
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = constructor();

const t1 = v1.AsyncDisposableStack;

const v3 = new t1(v1);

try { v3.defer(v1); } catch (e) {}