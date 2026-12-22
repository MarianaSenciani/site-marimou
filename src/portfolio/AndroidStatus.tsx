import { BatteryFull, Signal, Wifi, Bell } from './ds-icons';
import './android-device.css';
export function AndroidStatus({ showTime = true }: { showTime?: boolean }) {
  return <div className="android-status" aria-hidden="true"><span>{showTime && '9:41 '}<Bell /></span><i /><span><Signal /><Wifi /><BatteryFull /></span></div>;
}
