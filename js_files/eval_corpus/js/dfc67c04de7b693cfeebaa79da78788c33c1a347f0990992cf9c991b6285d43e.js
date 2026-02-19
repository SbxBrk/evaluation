
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = constructor(7n);

const t1 = v2.Object;

const v4 = t1(7n);

const t2 = v2.AsyncDisposableStack;

const v6 = new t2();

try { v6.adopt(v6, v4); } catch (e) {}