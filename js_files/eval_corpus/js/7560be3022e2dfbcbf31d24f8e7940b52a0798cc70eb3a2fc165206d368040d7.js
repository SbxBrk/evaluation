
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const t0 = Int32Array.constructor;
FuzzerInjectionPoint(2);
const v2 = t0();
FuzzerInjectionPoint(3);
const v5 = new BigInt64Array(9);
FuzzerInjectionPoint(4);
const v6 = {};
FuzzerInjectionPoint(5);
v6.getOwnPropertyDescriptor = v2;
FuzzerInjectionPoint(6);
const v8 = new Proxy(v5, v6);
FuzzerInjectionPoint(7);
Object.entries(v8);
FuzzerInjectionPoint(8);