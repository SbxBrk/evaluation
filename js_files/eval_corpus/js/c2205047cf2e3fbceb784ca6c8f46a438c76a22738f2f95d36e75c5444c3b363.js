
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = constructor();

const t1 = v2.AsyncDisposableStack;

const v4 = new t1();

const v5 = v4.constructor;

const v6 = new v5(v5, v2, constructor, v2);

const v7 = v6.use;

try { v7.apply(-190116074); } catch (e) {}