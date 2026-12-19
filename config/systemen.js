/*
 * De vijf ondersteunende systemen in korte vorm, voor voorstellen en de beleidsmatrix.
 * Afgeleid van de canonieke definitie in config/chaos.js: één definitie per systeem.
 * `id` is stabiel: voorstellen en de beleidsmatrix verwijzen ernaar.
 */
const SYSTEMEN = CHAOS.systemen.map(({ id, naam, rol, icoon, kern, zin }) => ({ id, naam, rol, icoon, wat: `${kern}. ${zin}` }));
