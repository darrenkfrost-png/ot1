import { useReducedMotion } from 'motion/react';
import { useSettings } from '../context/SettingsContext';

/** True when less movement is asked for, by the device or by either of the site's own settings. */
export const useCalm = () => {
  const device = useReducedMotion();
  const { settings } = useSettings();
  return !!device || !!settings.reduceMotion || settings.animationsEnabled === false;
};
