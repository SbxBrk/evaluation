
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = constructor();

const t1 = v1.AsyncDisposableStack;

const v3 = new t1();

const v4 = v3.constructor;

const v5 = new v4(v1, v4, constructor);

const v6 = v5.use;

try { v6(v4, v4); } catch (e) {}