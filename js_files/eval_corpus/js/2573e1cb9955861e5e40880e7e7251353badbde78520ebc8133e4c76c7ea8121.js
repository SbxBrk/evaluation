
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const t0 = constructor().AsyncDisposableStack;

const v4 = new t0();

try { v4.defer(128); } catch (e) {}