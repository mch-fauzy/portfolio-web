export interface Metric {
  readonly label: string;
  readonly value: string;
  readonly description: string;
}

export interface ProfileImage {
  readonly src: string;
  readonly width: number;
  readonly height: number;
  readonly alt: string;
}
