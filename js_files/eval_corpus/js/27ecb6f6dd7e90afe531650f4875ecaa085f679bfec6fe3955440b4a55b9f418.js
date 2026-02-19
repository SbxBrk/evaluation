
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new BigInt64Array(9);
FuzzerInjectionPoint(2);
const v5 = new Proxy(v2, {});
FuzzerInjectionPoint(3);
Object.entries(v5);
FuzzerInjectionPoint(4);