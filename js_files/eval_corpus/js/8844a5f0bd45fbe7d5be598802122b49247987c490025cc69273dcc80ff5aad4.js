
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = {};
FuzzerInjectionPoint(2);
const v2 = {};
FuzzerInjectionPoint(3);
v2.ownKeys = v0;
FuzzerInjectionPoint(4);
const v4 = new Proxy(BigInt64Array, v2);
FuzzerInjectionPoint(5);
Object.freeze(BigInt64Array);
FuzzerInjectionPoint(6);
try { Object.isSealed(v4); } catch (e) {}
FuzzerInjectionPoint(7);