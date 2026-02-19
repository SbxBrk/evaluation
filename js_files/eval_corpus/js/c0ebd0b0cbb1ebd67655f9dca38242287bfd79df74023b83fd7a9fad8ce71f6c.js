
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = ("m").split("m");
FuzzerInjectionPoint(2);
v1.f = v1;
FuzzerInjectionPoint(3);