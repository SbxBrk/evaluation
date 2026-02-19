
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new Uint16Array(2018);
FuzzerInjectionPoint(2);
v3.findIndex(parseInt);
FuzzerInjectionPoint(3);