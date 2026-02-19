
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new Uint16Array(9, 10, 10);
FuzzerInjectionPoint(2);
const v5 = new Float64Array();
FuzzerInjectionPoint(3);
v5[3] = 10;
FuzzerInjectionPoint(4);
v3.buffer /= 9;
FuzzerInjectionPoint(5);