
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = Array(57534);
FuzzerInjectionPoint(2);
v3[83] = -1098462718;
FuzzerInjectionPoint(3);
JSON.stringify(v3, 268435456);
FuzzerInjectionPoint(4);