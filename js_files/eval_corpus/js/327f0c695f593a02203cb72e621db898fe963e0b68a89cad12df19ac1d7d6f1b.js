
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v1 = 5.0;
FuzzerInjectionPoint(2);
v1--;
FuzzerInjectionPoint(3);
(9007199254740991 / v1).toLocaleString();
FuzzerInjectionPoint(4);