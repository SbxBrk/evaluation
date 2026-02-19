
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [21648];
FuzzerInjectionPoint(2);
v1[1] = v1;
FuzzerInjectionPoint(3);
v1.unshift(3);
FuzzerInjectionPoint(4);