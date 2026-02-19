
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = Array();
FuzzerInjectionPoint(2);
v2[768] = Proxy;
FuzzerInjectionPoint(3);
JSON.stringify(v2);
FuzzerInjectionPoint(4);