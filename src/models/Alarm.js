export class Alarm {
  constructor({
    id = null,
    time = { hours: 7, minutes: 0 },
    label = 'Alarm',
    enabled = true,
    sound = 'default',
    repeat = {
      monday: false,
      tuesday: false,
      wednesday: false,
      thursday: false,
      friday: false,
      saturday: false,
      sunday: false
    },
    snoozeEnabled = true,
    snoozeDuration = 5,
    createdAt = null
  } = {}) {
    this.id = id || Date.now().toString();
    this.time = time;
    this.label = label;
    this.enabled = enabled;
    this.sound = sound;
    this.repeat = repeat;
    this.snoozeEnabled = snoozeEnabled;
    this.snoozeDuration = snoozeDuration;
    this.createdAt = createdAt || new Date().toISOString();
  }

  static validate(alarm) {
    const errors = [];

    if (!alarm || typeof alarm !== 'object') {
      errors.push('Alarm must be a valid object');
      return errors;
    }

    if (!alarm.time || typeof alarm.time !== 'object') {
      errors.push('Time must be an object with hours and minutes');
    } else {
      const { hours, minutes } = alarm.time;
      
      if (typeof hours !== 'number' || hours < 0 || hours > 23) {
        errors.push('Hours must be a number between 0 and 23');
      }
      
      if (typeof minutes !== 'number' || minutes < 0 || minutes > 59) {
        errors.push('Minutes must be a number between 0 and 59');
      }
    }

    if (typeof alarm.label !== 'string' || alarm.label.trim().length === 0) {
      errors.push('Label must be a non-empty string');
    }

    if (typeof alarm.enabled !== 'boolean') {
      errors.push('Enabled must be a boolean');
    }

    if (typeof alarm.sound !== 'string') {
      errors.push('Sound must be a string');
    }

    if (!alarm.repeat || typeof alarm.repeat !== 'object') {
      errors.push('Repeat settings must be an object');
    } else {
      const validDays = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'];
      const repeatDays = Object.keys(alarm.repeat);
      
      for (const day of repeatDays) {
        if (!validDays.includes(day)) {
          errors.push(`Invalid repeat day: ${day}`);
        } else if (typeof alarm.repeat[day] !== 'boolean') {
          errors.push(`Repeat setting for ${day} must be a boolean`);
        }
      }
    }

    if (typeof alarm.snoozeEnabled !== 'boolean') {
      errors.push('Snooze enabled must be a boolean');
    }

    if (typeof alarm.snoozeDuration !== 'number' || alarm.snoozeDuration < 1 || alarm.snoozeDuration > 60) {
      errors.push('Snooze duration must be a number between 1 and 60 minutes');
    }

    return errors;
  }

  static isValid(alarm) {
    return this.validate(alarm).length === 0;
  }

  getDisplayTime() {
    const { hours, minutes } = this.time;
    const hour12 = hours % 12 || 12;
    const ampm = hours >= 12 ? 'PM' : 'AM';
    const minuteStr = minutes.toString().padStart(2, '0');
    
    return `${hour12}:${minuteStr} ${ampm}`;
  }

  getActiveRepeatDays() {
    const days = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'];
    const activeDays = days.filter(day => this.repeat[day]);
    
    if (activeDays.length === 0) {
      return [];
    }
    
    if (activeDays.length === 7) {
      return ['Every day'];
    }
    
    const weekdays = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday'];
    const weekends = ['saturday', 'sunday'];
    
    const isWeekdays = weekdays.every(day => activeDays.includes(day));
    const isWeekends = weekends.every(day => activeDays.includes(day));
    
    if (isWeekdays && !isWeekends) {
      return ['Weekdays'];
    }
    
    if (!isWeekdays && isWeekends) {
      return ['Weekends'];
    }
    
    return activeDays.map(day => day.charAt(0).toUpperCase() + day.slice(1));
  }

  shouldRingToday() {
    const activeDays = this.getActiveRepeatDays();
    
    if (activeDays.length === 0 || activeDays.includes('Every day')) {
      return true;
    }
    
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
    return this.repeat[todayName] === true;
  }

  toPlainObject() {
    return {
      id: this.id,
      time: this.time,
      label: this.label,
      enabled: this.enabled,
      sound: this.sound,
      repeat: this.repeat,
      snoozeEnabled: this.snoozeEnabled,
      snoozeDuration: this.snoozeDuration,
      createdAt: this.createdAt
    };
  }
}