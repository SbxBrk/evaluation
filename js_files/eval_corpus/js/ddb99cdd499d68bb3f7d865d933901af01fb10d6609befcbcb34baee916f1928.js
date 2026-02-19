
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = 9007199254740992n * 9007199254740992n;

v1 | v1;

const t1 = constructor().AsyncDisposableStack;

const v6 = new t1();

try { v6.defer(v6, v1, v1, constructor); } catch (e) {}