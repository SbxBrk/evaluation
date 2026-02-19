
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const t0 = this.Float16Array;

const v3 = new t0();

const t2 = constructor().AsyncDisposableStack;

const v7 = new t2(v3);

try { v7.adopt(Array, v3); } catch (e) {}