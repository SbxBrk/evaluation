
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = ([44184,-6,127])[5];
FuzzerInjectionPoint(2);
const v4 = Array(103);
FuzzerInjectionPoint(3);
let v5 = -0.0;
FuzzerInjectionPoint(4);
v5--;
FuzzerInjectionPoint(5);
v4[103] = v5;
FuzzerInjectionPoint(6);
v4.includes(v1, v5);
FuzzerInjectionPoint(7);