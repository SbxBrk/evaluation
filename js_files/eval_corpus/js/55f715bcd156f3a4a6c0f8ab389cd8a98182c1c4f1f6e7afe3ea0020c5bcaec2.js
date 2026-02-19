
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Int16Array(70);
FuzzerInjectionPoint(2);
v2.includes(v2, -7655);
FuzzerInjectionPoint(3);