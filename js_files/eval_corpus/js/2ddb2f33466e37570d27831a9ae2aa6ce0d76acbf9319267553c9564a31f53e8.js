
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Int8Array(255);

const v3 = v2[32];

const v5 = constructor(constructor, v3, constructor, constructor);

v5[Symbol.dispose] = v3;

const t4 = v5.AsyncDisposableStack;

const v9 = new t4();

try { v9.use(v5); } catch (e) {}