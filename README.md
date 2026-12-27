# Preis am Knopf prüfen

ZIP entpacken, `beispiel.html` doppelklicken. Im Satz steht «pro Monat», beim Preis «einmalig». Mit «pro Monat» einsetzen änderst du den Preiszusatz und wiederholst den Test. «Fehler wieder zeigen» stellt den Ausgangszustand her. Das Beispiel ist erfunden und läuft offline.

## Im eigenen lokalen Seitentest

Übernimm `preis.js` als normales Skript in deine Testseite oder kopiere die Funktion in deinen Browser-Test. Sobald der Preis gerendert ist:

```js
const block = document.querySelector("#wechsel").parentElement;
pruefe(block, ".preis strong", "18 €");
pruefe(block, ".preis span", "pro Monat");
```

Wähle deine eindeutige Aktion und den kleinsten gemeinsamen Bereich mit dem Preis. Passe die Selektoren an: je ein HTML-Element mit reinem Text, ohne Unterelemente. Steht der Zeitraum in einem längeren Satz, prüfe den ganzen Satz. Gib das Soll unabhängig von der Seite vor. Lass den Test bei einer Ausnahme scheitern.

Der Vergleich nutzt `innerText`, entfernt äussere Leerzeichen und fasst Leerraum zusammen. Das Soll braucht einfache Abstände. Fehlende, doppelte oder leere Treffer scheitern. Für jede Ansicht und jeden Zustand musst du den Aufruf selbst wiederholen.

Ein aktueller Browser mit `checkVisibility` ist nötig. Der Test prüft unter anderem `display: none`, `visibility: hidden`, `opacity: 0` und eine Fläche grösser als null. Verdeckt, abgeschnitten, ausserhalb des Bildschirms oder in Hintergrundfarbe kann der Text trotzdem sein. Der Test bewertet weder die übrige Seite noch das Angebot oder eine Zahlung.

Fehlt eine Prüffunktion? Ein Issue ist freiwillig und öffentlich, einschliesslich Kontoname, Titel und Text. Bitte nur die fehlende Funktion beschreiben. Keine Dateien, Preise, Kontaktdaten oder echten Fälle.
