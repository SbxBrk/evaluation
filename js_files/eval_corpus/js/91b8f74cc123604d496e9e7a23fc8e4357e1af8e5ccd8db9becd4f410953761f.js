
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v2 = -57060;
FuzzerInjectionPoint(2);
v2++;
FuzzerInjectionPoint(3);
Math.tan(1.6499605802751037e+308 / v2);
FuzzerInjectionPoint(4);