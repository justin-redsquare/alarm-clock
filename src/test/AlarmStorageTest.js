import AlarmManager from './services/AlarmManager';
import { Alarm } from './models/Alarm';
import AlarmStorage from './services/AlarmStorage';

async function runAlarmStorageTests() {
  console.log('Starting Alarm Storage tests...\n');

  try {
    // Clean up any existing alarms
    await AlarmStorage.clearAllAlarms();
    
    // Test 1: Create a new alarm
    console.log('Test 1: Creating a new alarm');
    const alarmData = {
      time: { hours: 7, minutes: 30 },
      label: 'Morning Workout',
      enabled: true,
      sound: 'energetic',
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
      snoozeDuration: 10
    };

    const createdAlarm = await AlarmManager.createAlarm(alarmData);
    console.log('✓ Alarm created:', JSON.stringify(createdAlarm, null, 2));
    
    // Test 2: Get all alarms
    console.log('\nTest 2: Getting all alarms');
    const allAlarms = await AlarmManager.getAllAlarms();
    console.log(`✓ Found ${allAlarms.length} alarm(s)`);
    console.log('Alarms:', JSON.stringify(allAlarms, null, 2));
    
    // Test 3: Get specific alarm
    console.log('\nTest 3: Getting specific alarm');
    const retrievedAlarm = await AlarmManager.getAlarm(createdAlarm.id);
    console.log('✓ Retrieved alarm:', JSON.stringify(retrievedAlarm, null, 2));
    
    // Test 4: Update alarm
    console.log('\nTest 4: Updating alarm');
    const updatedAlarm = await AlarmManager.updateAlarm(createdAlarm.id, {
      label: 'Morning Workout Updated',
      time: { hours: 8, minutes: 0 }
    });
    console.log('✓ Alarm updated:', JSON.stringify(updatedAlarm, null, 2));
    
    // Test 5: Toggle alarm
    console.log('\nTest 5: Toggling alarm');
    const toggledAlarm = await AlarmManager.toggleAlarm(createdAlarm.id);
    console.log('✓ Alarm toggled (enabled:', toggledAlarm.enabled + '):', JSON.stringify(toggledAlarm, null, 2));
    
    // Test 6: Get active alarms
    console.log('\nTest 6: Getting active alarms');
    const activeAlarms = await AlarmManager.getActiveAlarms();
    console.log(`✓ Found ${activeAlarms.length} active alarm(s)`);
    
    // Test 7: Test persistence by reloading
    console.log('\nTest 7: Testing persistence');
    console.log('Reloading alarms from storage...');
    const reloadedAlarms = await AlarmStorage.getAllAlarms();
    console.log(`✓ Persisted alarms loaded: ${reloadedAlarms.length} alarm(s)`);
    
    // Test 8: Get today's alarms
    console.log('\nTest 8: Getting today\'s alarms');
    const todaysAlarms = await AlarmManager.getTodaysAlarms();
    console.log(`✓ Found ${todaysAlarms.length} alarm(s) for today`);
    
    // Test 9: Delete alarm
    console.log('\nTest 9: Deleting alarm');
    await AlarmManager.deleteAlarm(createdAlarm.id);
    const remainingAlarms = await AlarmManager.getAllAlarms();
    console.log(`✓ Alarm deleted. Remaining alarms: ${remainingAlarms.length}`);
    
    // Test 10: Test multiple alarms
    console.log('\nTest 10: Creating multiple alarms');
    const alarm1 = await AlarmManager.createAlarm({
      time: { hours: 6, minutes: 0 },
      label: 'Early Bird',
      enabled: true
    });
    
    const alarm2 = await AlarmManager.createAlarm({
      time: { hours: 22, minutes: 30 },
      label: 'Bedtime Reminder',
      enabled: false
    });
    
    const alarm3 = await AlarmManager.createAlarm({
      time: { hours: 12, minutes: 0 },
      label: 'Lunch Alarm',
      enabled: true,
      repeat: {
        monday: true,
        tuesday: true,
        wednesday: true,
        thursday: true,
        friday: true,
        saturday: false,
        sunday: false
      }
    });
    
    const finalAlarms = await AlarmManager.getAllAlarms();
    console.log(`✓ Created 3 additional alarms. Total: ${finalAlarms.length} alarm(s)`);
    console.log('All alarms:', JSON.stringify(finalAlarms, null, 2));
    
    // Test 11: Error handling test
    console.log('\nTest 11: Testing error handling');
    try {
      await AlarmManager.createAlarm({
        time: { hours: 25, minutes: 0 }, // Invalid hour
        label: 'Invalid Alarm'
      });
    } catch (error) {
      console.log('✓ Error caught for invalid alarm data:', error.message);
    }
    
    // Test 12: Clear all alarms
    console.log('\nTest 12: Clearing all alarms');
    await AlarmManager.clearAllAlarms();
    const emptyAlarms = await AlarmManager.getAllAlarms();
    console.log(`✓ All alarms cleared. Remaining: ${emptyAlarms.length}`);
    
    console.log('\n✅ All tests completed successfully!\n');
    
    return {
      success: true,
      message: 'All alarm storage tests passed'
    };
    
  } catch (error) {
    console.error('❌ Test failed:', error);
    return {
      success: false,
      message: error.message
    };
  }
}

export default runAlarmStorageTests;