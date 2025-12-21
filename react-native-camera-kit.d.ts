declare module "react-native-camera-kit" {
  import { Component } from "react";
    import { ViewStyle } from "react-native";

  interface CameraScreenProps {
    style?: ViewStyle;
    scanBarcode?: boolean;
    onReadCode?: (event: { nativeEvent: { codeStringValue: string } }) => void;
    showFrame?: boolean;
    laserColor?: string;
    frameColor?: string;
  }

  export class CameraScreen extends Component<CameraScreenProps> {}
}