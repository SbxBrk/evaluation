
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const t0 = constructor().AsyncDisposableStack;

const v3 = new t0();

const v4 = { __proto__: v3 };

try { v4.adopt(); } catch (e) {}