import * as Notifications from 'expo-notifications';
import { Platform } from 'react-native';

import type { ScheduledItem } from '../utils/reminders';
import { splitTime } from '../utils/time';

/** Notificações locais não existem na web. */
export const notificationsSupported = Platform.OS !== 'web';

if (notificationsSupported) {
  Notifications.setNotificationHandler({
    handleNotification: async () => ({
      shouldShowBanner: true,
      shouldShowList: true,
      shouldPlaySound: true,
      shouldSetBadge: false,
    }),
  });
}

// No Android o som é definido pelo canal, por isso há um canal com e outro sem som.
async function ensureChannel(sound: boolean): Promise<string> {
  const id = sound ? 'care-sound' : 'care-silent';
  if (Platform.OS === 'android') {
    await Notifications.setNotificationChannelAsync(id, {
      name: sound ? 'Lembretes de cuidado' : 'Lembretes silenciosos',
      importance: sound
        ? Notifications.AndroidImportance.DEFAULT
        : Notifications.AndroidImportance.LOW,
    });
  }
  return id;
}

/** Pede permissão apenas quando a pessoa ativa um lembrete. */
export async function requestPermission(): Promise<boolean> {
  if (!notificationsSupported) return false;
  await ensureChannel(true); // Android 13+ exige um canal antes do pedido
  const current = await Notifications.getPermissionsAsync();
  if (current.granted) return true;
  return (await Notifications.requestPermissionsAsync()).granted;
}

let queue: Promise<void> = Promise.resolve();

/**
 * Cancela tudo e agenda de novo a lista atual. É simples e evita lembretes
 * "fantasmas". A fila impede que duas sincronizações se misturem.
 */
export function syncNotifications(items: ScheduledItem[], sound: boolean): Promise<void> {
  queue = queue
    .catch(() => undefined)
    .then(async () => {
      if (!notificationsSupported) return;
      await Notifications.cancelAllScheduledNotificationsAsync();
      if (items.length === 0 || !(await Notifications.getPermissionsAsync()).granted) return;
      const channelId = await ensureChannel(sound);
      for (const item of items) {
        await Notifications.scheduleNotificationAsync({
          content: { title: item.title, body: 'Hora do seu momento de cuidado.', sound },
          trigger: {
            type: Notifications.SchedulableTriggerInputTypes.DAILY,
            channelId,
            ...splitTime(item.time),
          },
        });
      }
    });
  return queue;
}
