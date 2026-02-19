
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = constructor().AsyncDisposableStack;

const v3 = new v2();

try { v3.adopt(v2); } catch (e) {}