
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Date(Date);
FuzzerInjectionPoint(2);
v1.setUTCFullYear(v1, Date);
FuzzerInjectionPoint(3);