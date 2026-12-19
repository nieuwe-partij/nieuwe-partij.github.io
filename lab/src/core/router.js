/*
 * Hash-routing. Een hash is een rubriek (#beleidslab), een plaats binnen een rubriek (#procedure),
 * of een rubriek met parameters, gescheiden door een dubbelpunt (#beleidslab:mobiliteitsproject:c).
 */
export function leesHash(hash) {
  const [id, ...param] = decodeURIComponent(hash.replace(/^#/, '')).split(':');
  return { id, param };
}

export function maakRouter({ views, start, opWissel }) {
  function route() {
    const { id, param } = leesHash(location.hash);
    const doel = (id && document.getElementById(id)) || document.getElementById(start);
    const sectie = doel.closest('.view') || document.getElementById(start);
    const view = views.find(v => v.id === sectie.id);
    view.opParam?.(param);
    opWissel(view);
    if (doel !== sectie) doel.scrollIntoView(); else scrollTo(0, 0);
  }
  addEventListener('hashchange', route);
  return { route };
}
