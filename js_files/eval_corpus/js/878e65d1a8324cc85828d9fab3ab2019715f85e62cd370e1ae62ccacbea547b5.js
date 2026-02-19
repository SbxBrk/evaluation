
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Set();
FuzzerInjectionPoint(2);
const t1 = v2.__proto__;
FuzzerInjectionPoint(3);
t1[Symbol.iterator] = 44567;
FuzzerInjectionPoint(4);