
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
/[xyz](?<a>)?/d["exec"]("exec");
FuzzerInjectionPoint(2);