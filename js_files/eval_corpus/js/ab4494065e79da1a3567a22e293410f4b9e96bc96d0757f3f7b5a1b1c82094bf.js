
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Uint8Array();
FuzzerInjectionPoint(2);
(13n).constructor.asUintN(1000000000000.0, v1);
FuzzerInjectionPoint(3);