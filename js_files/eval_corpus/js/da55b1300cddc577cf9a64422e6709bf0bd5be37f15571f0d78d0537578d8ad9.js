
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new Proxy([-536870912,65537,16882,7,4294967296,-2147483647], Reflect);
FuzzerInjectionPoint(2);
const v4 = { ...v3 };
FuzzerInjectionPoint(3);