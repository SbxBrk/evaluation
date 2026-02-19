
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = constructor();

const v2 = v1.AsyncDisposableStack;

const v3 = new v2();

const v4 = v3.move(v2, v3, constructor);

try { v3.move(v3, v2, v1, v4); } catch (e) {}