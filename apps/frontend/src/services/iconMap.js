import {
  Activity,
  BatteryCharging,
  CameraOff,
  CircleDot,
  Disc3,
  Droplets,
  FlaskConical,
  Fuel,
  KeyRound,
  MapPin,
  Search,
  Settings,
  ShieldCheck,
  SprayCan,
} from 'lucide-vue-next';

export const iconMap = {
  Activity,
  BatteryCharging,
  CameraOff,
  CircleDot,
  Disc3,
  Droplets,
  FlaskConical,
  Fuel,
  KeyRound,
  MapPin,
  Search,
  Settings,
  ShieldCheck,
  SprayCan,
};

export function resolveIcon(icon) {
  if (typeof icon !== 'string') {
    return icon || CameraOff;
  }

  return iconMap[icon] || CameraOff;
}
