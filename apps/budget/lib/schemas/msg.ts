export type Msg = (key: string) => string;

export const identity: Msg = (key) => key;
