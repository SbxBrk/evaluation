
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = ([44184,-6,127])[5];
FuzzerInjectionPoint(2);
const v4 = Array();
FuzzerInjectionPoint(3);
v4[103] = -0.0;
FuzzerInjectionPoint(4);
v4.includes(v1, -0.0);
FuzzerInjectionPoint(5);