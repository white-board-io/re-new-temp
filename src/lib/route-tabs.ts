"use client";

import { useEffect } from "react";

// Shared by the solar module and manufacturing tab bars. Each tab is its own
// route (/products/solar-module/<id>, /manufacturing/<id>) so search engines
// can index it; these pages used to switch tabs on the URL hash instead.

/** Scrolls so the panel starts just below the sticky header and tab bar. */
export function scrollToTabContentStart(panelId: string, tabsId: string) {
  window.requestAnimationFrame(() => {
    const panel = document.getElementById(panelId);
    if (!panel) return;

    const header = document.querySelector("header");
    const tabs = document.getElementById(tabsId);
    const headerBottom = header?.getBoundingClientRect().bottom ?? 0;
    const tabsHeight = tabs?.getBoundingClientRect().height ?? 0;

    window.scrollTo({
      top: window.scrollY + panel.getBoundingClientRect().top - headerBottom - tabsHeight,
      behavior: "auto",
    });
  });
}

/**
 * Sends old hash links (e.g. /manufacturing#dholera, kept by bookmarks and
 * other sites) to the tab's own route. The server redirects the bare path to
 * the default tab and the browser keeps the hash, so it is read here.
 *
 * Another tab is loaded in full, at `anchorId` so it opens at the tab bar as
 * the hash links did: a client-side router.replace this early in hydration
 * leaves the first page's canonical and description tags in the head.
 */
export function useLegacyHashRedirect<Id extends string>({
  activeId,
  isId,
  hrefFor,
  anchorId,
  panelId,
  tabsId,
}: {
  activeId: Id | null;
  isId: (value: string) => value is Id;
  hrefFor: (id: Id) => string;
  anchorId: string;
  panelId: string;
  tabsId: string;
}) {
  useEffect(() => {
    const hash = decodeURIComponent(window.location.hash.slice(1));
    if (!isId(hash)) return;

    if (hash !== activeId) {
      window.location.replace(`${hrefFor(hash)}#${anchorId}`);
      return;
    }
    window.history.replaceState(window.history.state, "", window.location.pathname + window.location.search);
    scrollToTabContentStart(panelId, tabsId);
  }, [activeId, anchorId, hrefFor, isId, panelId, tabsId]);
}
