
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new Int16Array(9);
FuzzerInjectionPoint(2);
v3.lastIndexOf(0.1926593146697816);
FuzzerInjectionPoint(3);