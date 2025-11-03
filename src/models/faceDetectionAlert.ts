export interface IFaceDetectionAlert {
  id: string;
  timestamp: string;
  prediction: number;
  individual: {
    id: string;
    image_url: string;
  };
  store: {
    id: string;
    name: string;
    location: string;
  };
  camera: {
    id: number;
    location: string;
  };
  detection_image: string;
}
