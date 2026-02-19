
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = Array(Date);
FuzzerInjectionPoint(2);
v2[704] = Date;
FuzzerInjectionPoint(3);
v2.shift();
FuzzerInjectionPoint(4);