
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = ("valueOf").anchor();
FuzzerInjectionPoint(2);
v1.search(v1);
FuzzerInjectionPoint(3);