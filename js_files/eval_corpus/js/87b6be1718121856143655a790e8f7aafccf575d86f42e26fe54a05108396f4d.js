
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = Array(256);
FuzzerInjectionPoint(2);
const v5 = new Proxy(v2, {});
FuzzerInjectionPoint(3);
v5.pop();
FuzzerInjectionPoint(4);