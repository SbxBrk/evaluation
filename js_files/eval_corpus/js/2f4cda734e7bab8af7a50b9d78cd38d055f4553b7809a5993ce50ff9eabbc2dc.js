
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Set();
FuzzerInjectionPoint(2);
const v3 = v1.entries().__proto__;
FuzzerInjectionPoint(3);
v3.return = v3;
FuzzerInjectionPoint(4);