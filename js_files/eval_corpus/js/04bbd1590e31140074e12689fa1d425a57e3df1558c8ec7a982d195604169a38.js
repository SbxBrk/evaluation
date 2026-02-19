
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = constructor();

const t1 = v2.AsyncDisposableStack;

const v4 = new t1(v2);

try { v4.use(20550799); } catch (e) {}