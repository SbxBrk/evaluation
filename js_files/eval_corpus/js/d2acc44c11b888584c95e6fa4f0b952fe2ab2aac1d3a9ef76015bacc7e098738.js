
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const t0 = "1073741823";
FuzzerInjectionPoint(2);
delete t0.length;
FuzzerInjectionPoint(3);