
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [-9.281820383163979,-844.3088521549797,2.0,-2.220446049250313e-16,0.6395567114098742];
FuzzerInjectionPoint(2);
v1[5] = -45809;
FuzzerInjectionPoint(3);
v1.unshift(-163530867);
FuzzerInjectionPoint(4);