
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = ("-767161113").toLocaleUpperCase;
FuzzerInjectionPoint(2);
try { v1("-767161113", v1, v1, "-767161113", v1); } catch (e) {}
FuzzerInjectionPoint(3);