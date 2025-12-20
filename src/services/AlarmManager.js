import { Alarm } from '../models/Alarm';
import AlarmStorage from './AlarmStorage';

export class AlarmManager {
  constructor() {
    this.listeners = new Set();
  }

  addListener(callback) {
    this.listeners.add(callback);
    return () => this.listeners.delete(callback);
  }

  notifyListeners(data) {
    this.listeners.forEach(callback => {
      try {
        callback(data);
      } catch (error) {
        console.error('Error in alarm listener:', error);
      }
    });
  }

  async createAlarm(alarmData) {
    try {
      const validationErrors = Alarm.validate(alarmData);
      if (validationErrors.length > 0) {
        throw new Error(`Invalid alarm data: ${validationErrors.join(', ')}`);
      }

      const alarm = new Alarm(alarmData);
      const savedAlarm = await AlarmStorage.saveAlarm(alarm.toPlainObject());
      
      this.notifyListeners({
        type: 'alarm_created',
        alarm: savedAlarm
      });

      return savedAlarm;
    } catch (error) {
      console.error('Error creating alarm:', error);
      throw error;
    }
  }

  async getAllAlarms() {
    try {
      return await AlarmStorage.getAllAlarms();
    } catch (error) {
      console.error('Error getting all alarms:', error);
      throw error;
    }
  }

  async getAlarm(alarmId) {
    try {
      const alarm = await AlarmStorage.getAlarm(alarmId);
      if (!alarm) {
        throw new Error(`Alarm with id ${alarmId} not found`);
      }
      return alarm;
    } catch (error) {
      console.error('Error getting alarm:', error);
      throw error;
    }
  }

  async updateAlarm(alarmId, updates) {
    try {
      if (!alarmId) {
        throw new Error('Alarm ID is required');
      }

      const existingAlarm = await this.getAlarm(alarmId);
      const updatedAlarmData = { ...existingAlarm, ...updates, id: alarmId };

      const validationErrors = Alarm.validate(updatedAlarmData);
      if (validationErrors.length > 0) {
        throw new Error(`Invalid alarm data: ${validationErrors.join(', ')}`);
      }

      const updatedAlarm = await AlarmStorage.updateAlarm(alarmId, updates);
      
      this.notifyListeners({
        type: 'alarm_updated',
        alarm: updatedAlarm
      });

      return updatedAlarm;
    } catch (error) {
      console.error('Error updating alarm:', error);
      throw error;
    }
  }

  async deleteAlarm(alarmId) {
    try {
      if (!alarmId) {
        throw new Error('Alarm ID is required');
      }

      await AlarmStorage.deleteAlarm(alarmId);
      
      this.notifyListeners({
        type: 'alarm_deleted',
        alarmId: alarmId
      });

      return true;
    } catch (error) {
      console.error('Error deleting alarm:', error);
      throw error;
    }
  }

  async toggleAlarm(alarmId) {
    try {
      if (!alarmId) {
        throw new Error('Alarm ID is required');
      }

      const toggledAlarm = await AlarmStorage.toggleAlarm(alarmId);
      
      this.notifyListeners({
        type: 'alarm_toggled',
        alarm: toggledAlarm
      });

      return toggledAlarm;
    } catch (error) {
      console.error('Error toggling alarm:', error);
      throw error;
    }
  }

  async getActiveAlarms() {
    try {
      const alarms = await this.getAllAlarms();
      return alarms.filter(alarm => alarm.enabled);
    } catch (error) {
      console.error('Error getting active alarms:', error);
      throw error;
    }
  }

  async getTodaysAlarms() {
    try {
      const alarms = await this.getAllAlarms();
      const today = new Date().getDay();
      const dayMap = {
        0: 'sunday',
        1: 'monday',
        2: 'tuesday',
        3: 'wednesday',
        4: 'thursday',
        5: 'friday',
        6: 'saturday'
      };
      const todayName = dayMap[today];

      return alarms.filter(alarm => {
        if (!alarm.enabled) return false;
        
        const activeDays = Object.entries(alarm.repeat)
          .filter(([_, isActive]) => isActive)
          .map(([day]) => day);
        
        if (activeDays.length === 0) return true;
        
        return alarm.repeat[todayName] === true;
      });
    } catch (error) {
      console.error('Error getting today\'s alarms:', error);
      throw error;
    }
  }

  async createDefaultAlarm(time = { hours: 7, minutes: 0 }) {
    try {
      const defaultAlarmData = {
        time: time,
        label: 'Wake Up',
        enabled: true,
        sound: 'default',
        repeat: {
          monday: true,
          tuesday: true,
          wednesday: true,
          thursday: true,
          friday: true,
          saturday: false,
          sunday: false
        },
        snoozeEnabled: true,
        snoozeDuration: 5
      };

      return await this.createAlarm(defaultAlarmData);
    } catch (error) {
      console.error('Error creating default alarm:', error);
      throw error;
    }
  }

  async initializeDemoAlarms() {
    try {
      const existingAlarms = await this.getAllAlarms();
      
      if (existingAlarms.length === 0) {
        await this.createDefaultAlarm({ hours: 7, minutes: 0 });
        await this.createDefaultAlarm({ hours: 8, minutes: 30 });
        await this.createDefaultAlarm({ hours: 22, minutes: 0 });
        
        console.log('Demo alarms created successfully');
      }
    } catch (error) {
      console.error('Error initializing demo alarms:', error);
      throw error;
    }
  }

  async clearAllAlarms() {
    try {
      await AlarmStorage.clearAllAlarms();
      
      this.notifyListeners({
        type: 'alarms_cleared'
      });

      return true;
    } catch (error) {
      console.error('Error clearing all alarms:', error);
      throw error;
    }
  }

  static getInstance() {
    if (!this.instance) {
      this.instance = new AlarmManager();
    }
    return this.instance;
  }
}

export default AlarmManager.getInstance();