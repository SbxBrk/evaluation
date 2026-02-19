
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = { [4.0]: Uint32Array };
FuzzerInjectionPoint(2);
const v4 = new Proxy(v2, v2);
FuzzerInjectionPoint(3);
v4.__lookupSetter__(4.0);
FuzzerInjectionPoint(4);