
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = {};
FuzzerInjectionPoint(2);
v2.getOwnPropertyDescriptor = Uint8Array;
FuzzerInjectionPoint(3);
const v4 = new Proxy(BigInt64Array, v2);
FuzzerInjectionPoint(4);
Object.freeze(BigInt64Array);
FuzzerInjectionPoint(5);
try { Object.isSealed(v4); } catch (e) {}
FuzzerInjectionPoint(6);