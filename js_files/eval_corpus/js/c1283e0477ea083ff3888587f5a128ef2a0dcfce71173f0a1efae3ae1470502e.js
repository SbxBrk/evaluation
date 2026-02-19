
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Map();
FuzzerInjectionPoint(2);
const t1 = v2.keys().__proto__;
FuzzerInjectionPoint(3);
t1.return = 64;
FuzzerInjectionPoint(4);