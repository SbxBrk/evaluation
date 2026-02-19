
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Date(Date);
FuzzerInjectionPoint(2);
v1.setFullYear();
FuzzerInjectionPoint(3);
v1.setUTCMilliseconds();
FuzzerInjectionPoint(4);