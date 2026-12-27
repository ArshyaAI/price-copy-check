function pruefe(block, stelle, soll) {
  const treffer = block.querySelectorAll(stelle);
  if (treffer.length !== 1) throw Error(`${stelle}: ${treffer.length} Treffer`);
  const el = treffer[0];
  if (el.childElementCount) throw Error(`${stelle}: Text ohne Unterelemente wählen`);
  const { width, height } = el.getBoundingClientRect();
  const sichtbar = el.checkVisibility?.({ opacityProperty: true, visibilityProperty: true });
  if (!sichtbar || !width || !height)
    throw Error(`${stelle}: Sichtbarkeit nicht bestätigt`);
  const ist = el.innerText.trim().replace(/\s+/g, " ");
  if (!ist || ist !== soll) throw Error(`Am Knopf: «${ist}». Erwartet: «${soll}».`);
}
