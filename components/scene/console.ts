import { setConsoleFunction } from "three";

/**
 * React Three Fiber 9 erstellt intern noch eine `THREE.Clock`, die three.js seit
 * r183 als veraltet meldet. Aus diesem Projekt heraus lässt sich das nicht
 * ändern, also blenden wir genau diese eine Meldung aus.
 * Kann weg, sobald React Three Fiber keine `Clock` mehr verwendet.
 */
setConsoleFunction((type, message, ...params) => {
  if (message.startsWith("THREE.Clock: This module has been deprecated"))
    return;
  console[type](message, ...params);
});
