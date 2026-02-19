
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v8 = {};
FuzzerInjectionPoint(2);
let v11 = this;
FuzzerInjectionPoint(3);
v11[4] &= 9;
FuzzerInjectionPoint(4);
v11 -= v8;
FuzzerInjectionPoint(5);