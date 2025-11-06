export type Sport = 'football' | 'basketball';

export type Gender = 'male' | 'female';

export type Age = 'adult' | 'child';

export interface Team {
  name: string;
  colors: {
    primary: string;
    secondary: string;
  };
}

export interface ImageFile {
  file: File;
  preview: string;
}

export interface CanvasTextElement {
  id: number;
  text: string;
  x: number;
  y: number;
  size: number;
  color: string;
}
