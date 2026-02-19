
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = 0.0;
FuzzerInjectionPoint(2);
v0--;
FuzzerInjectionPoint(3);
Date["parse"]([Date(),v0]);
FuzzerInjectionPoint(4);