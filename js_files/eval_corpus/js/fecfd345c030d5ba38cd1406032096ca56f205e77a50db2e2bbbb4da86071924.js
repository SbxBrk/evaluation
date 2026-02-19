
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = {};
FuzzerInjectionPoint(2);
v1.ownKeys = BigInt64Array;
FuzzerInjectionPoint(3);
const v3 = new Proxy(BigInt64Array, v1);
FuzzerInjectionPoint(4);
try { Object.seal(v3); } catch (e) {}
FuzzerInjectionPoint(5);