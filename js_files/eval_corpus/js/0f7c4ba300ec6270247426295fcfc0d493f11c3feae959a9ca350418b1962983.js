
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v1 = 4294967296;
FuzzerInjectionPoint(2);
v1--;
FuzzerInjectionPoint(3);
v1.toExponential("execution");
FuzzerInjectionPoint(4);