// The web demo has no camera, so scanning explains itself instead.
import { Alert } from 'react-native';

export const CameraView = () => null;
export const useCameraPermissions = () => [
  { granted: false, canAskAgain: true },
  async () => {
    Alert.alert('Phone only', 'Barcode scanning works in the installed app.');
    return { granted: false };
  },
];
