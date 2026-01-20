export interface XmasStyle {
  id: string;
  name: string;
  description: string;
  prompt: string;
  icon: string;
}

export interface TransformationResult {
  imageUrl: string;
  originalUrl: string;
  styleId: string;
}
