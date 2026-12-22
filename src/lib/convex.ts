import { ConvexReactClient } from 'convex/react';

// Convex bağlantı adresi `npx convex dev` komutu çalıştırıldığında .env.local dosyasına otomatik yazılır.
const url = process.env.EXPO_PUBLIC_CONVEX_URL;

export const isConvexConfigured = Boolean(url);

export const convex = url ? new ConvexReactClient(url, { unsavedChangesWarning: false }) : null;
