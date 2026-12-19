/* Keuze uit een groep knoppen met een data-attribuut: één luisteraar voor de hele groep. */
export function bijKeuze(root, attribuut, kies) {
  root.addEventListener('click', e => {
    const b = e.target.closest(`[data-${attribuut}]`);
    if (b && root.contains(b)) kies(b.dataset[attribuut], b);
  });
}
