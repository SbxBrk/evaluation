
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = [[-286893208,-286893208]];
FuzzerInjectionPoint(2);
v2[10] = -286893208;
FuzzerInjectionPoint(3);
v2.length %= ("boolean").length;
FuzzerInjectionPoint(4);