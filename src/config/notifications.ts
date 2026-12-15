export const notification = {

} as const;

export type NotificationName = typeof notification[keyof typeof notification];