
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Uint8Array(4);
FuzzerInjectionPoint(2);
const v5 = new Proxy(v2, {});
FuzzerInjectionPoint(3);
const v6 = { ...v5 };
FuzzerInjectionPoint(4);