
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = ([2.220446049250313e-16,Infinity]).toLocaleString();
FuzzerInjectionPoint(2);
v1.replace(v1);
FuzzerInjectionPoint(3);