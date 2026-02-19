
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v3 = 127 >> -14;
FuzzerInjectionPoint(2);
v3++;
FuzzerInjectionPoint(3);
Math.log2(v3);
FuzzerInjectionPoint(4);