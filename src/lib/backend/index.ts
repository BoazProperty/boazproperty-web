// Single switch point: to change provider, export another Backend implementation here.
import { firebaseBackend } from './firebase';
export const backend = firebaseBackend;
export * from './types';
