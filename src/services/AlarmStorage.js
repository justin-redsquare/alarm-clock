import AsyncStorage from '@react-native-async-storage/async-storage';

const ALARMS_KEY = '@alarm_clock:alarms';

export class AlarmStorage {
  static async getAllAlarms() {
    try {
      const alarmsJson = await AsyncStorage.getItem(ALARMS_KEY);
      if (!alarmsJson) {
        return [];
      }
      
      const alarms = JSON.parse(alarmsJson);
      
      return Array.isArray(alarms) ? alarms : [];
    } catch (error) {
      console.error('Error loading alarms from storage:', error);
      return [];
    }
  }

  static async saveAlarm(alarm) {
    try {
      const alarms = await this.getAllAlarms();
      
      if (!alarm.id) {
        alarm.id = Date.now().toString();
      }
      
      const alarmIndex = alarms.findIndex(a => a.id === alarm.id);
      
      if (alarmIndex >= 0) {
        alarms[alarmIndex] = { ...alarms[alarmIndex], ...alarm };
      } else {
        alarms.push(alarm);
      }
      
      await AsyncStorage.setItem(ALARMS_KEY, JSON.stringify(alarms));
      return alarm;
    } catch (error) {
      console.error('Error saving alarm to storage:', error);
      throw error;
    }
  }

  static async deleteAlarm(alarmId) {
    try {
      const alarms = await this.getAllAlarms();
      const filteredAlarms = alarms.filter(alarm => alarm.id !== alarmId);
      
      await AsyncStorage.setItem(ALARMS_KEY, JSON.stringify(filteredAlarms));
      return true;
    } catch (error) {
      console.error('Error deleting alarm from storage:', error);
      throw error;
    }
  }

  static async updateAlarm(alarmId, updates) {
    try {
      const alarms = await this.getAllAlarms();
      const alarmIndex = alarms.findIndex(a => a.id === alarmId);
      
      if (alarmIndex === -1) {
        throw new Error(`Alarm with id ${alarmId} not found`);
      }
      
      const updatedAlarm = { ...alarms[alarmIndex], ...updates, id: alarmId };
      alarms[alarmIndex] = updatedAlarm;
      
      await AsyncStorage.setItem(ALARMS_KEY, JSON.stringify(alarms));
      return updatedAlarm;
    } catch (error) {
      console.error('Error updating alarm in storage:', error);
      throw error;
    }
  }

  static async getAlarm(alarmId) {
    try {
      const alarms = await this.getAllAlarms();
      return alarms.find(alarm => alarm.id === alarmId) || null;
    } catch (error) {
      console.error('Error getting alarm from storage:', error);
      return null;
    }
  }

  static async toggleAlarm(alarmId) {
    try {
      const alarm = await this.getAlarm(alarmId);
      if (!alarm) {
        throw new Error(`Alarm with id ${alarmId} not found`);
      }
      
      return await this.updateAlarm(alarmId, { enabled: !alarm.enabled });
    } catch (error) {
      console.error('Error toggling alarm:', error);
      throw error;
    }
  }

  static async clearAllAlarms() {
    try {
      await AsyncStorage.removeItem(ALARMS_KEY);
      return true;
    } catch (error) {
      console.error('Error clearing all alarms:', error);
      throw error;
    }
  }

  static async getActiveAlarms() {
    try {
      const alarms = await this.getAllAlarms();
      return alarms.filter(alarm => alarm.enabled);
    } catch (error) {
      console.error('Error getting active alarms:', error);
      return [];
    }
  }
}

export default AlarmStorage;