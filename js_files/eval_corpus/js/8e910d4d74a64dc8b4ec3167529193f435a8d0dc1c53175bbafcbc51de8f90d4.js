
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const t0 = constructor().AsyncDisposableStack;

const v4 = new t0();

const v6 = ({ __proto__: v4 }).defer;

try { v6.call(129); } catch (e) {}