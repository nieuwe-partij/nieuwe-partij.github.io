/*
 * Provider-onafhankelijke AI-dienst. Een adapter levert de uitvoer; deze dienst bewaakt het contract
 * en voegt de herkomst toe. Vandaag is er alleen de deterministische demo-adapter: geen API-sleutel,
 * geen externe gegevensverwerking. Een echte provider komt later achter dezelfde interface,
 * pas na een rechtsgrond, waarborgen en een publieke beslissing (zie de governancepagina).
 */
import { CAPABILITIES, controleer } from '../core/contracts/capabilities.js';

export class ContractFout extends Error {}

export function maakAI(adapter) {
  return {
    adapter,
    async voer(capability, invoer) {
      const contract = CAPABILITIES[capability];
      if (!contract) throw new ContractFout(`Onbekende capability: ${capability}.`);
      const invoerFouten = controleer(contract.invoer, invoer);
      if (invoerFouten.length) throw new ContractFout(`${capability}, invoer: ${invoerFouten.join(' ')}`);
      const uitvoer = await adapter.voer(capability, invoer);
      const uitvoerFouten = controleer(contract.uitvoer, uitvoer);
      if (uitvoerFouten.length) throw new ContractFout(`${capability}, uitvoer: ${uitvoerFouten.join(' ')}`);
      return {
        capability, uitvoer, status: 'voorstel',
        herkomst: { adapter: adapter.naam, modus: adapter.modus, versie: adapter.versie },
        grenzen: contract.grenzen
      };
    }
  };
}
