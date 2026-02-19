
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = constructor();

const v3 = v2.AsyncDisposableStack;

const v4 = new v3(v2, Array, v3, v2);

try { v4.use(Array); } catch (e) {}