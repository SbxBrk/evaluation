
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
gc();
FuzzerInjectionPoint(2);
const v3 = [];
FuzzerInjectionPoint(3);
v3[4] = v3;
FuzzerInjectionPoint(4);
new Uint16Array();
FuzzerInjectionPoint(5);
new Uint16Array(1073741824);
FuzzerInjectionPoint(6);