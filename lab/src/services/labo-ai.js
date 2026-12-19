/* De AI-dienst van het labo: vandaag altijd de deterministische demo-adapter. */
import { maakAI } from './ai.js';
import { demoAdapter } from './demo-adapter.js';
export const ai = maakAI(demoAdapter);
