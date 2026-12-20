export interface PickedAvatar {
  uri: string;
  name: string;
  type: string;
  size?: number;
}

export declare function pickAvatar(): Promise<PickedAvatar | null>;
