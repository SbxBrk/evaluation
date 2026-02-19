
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = new Int16Array(317);
FuzzerInjectionPoint(2);
const v5 = v4.join(3916);
FuzzerInjectionPoint(3);
(268435456n).constructor.asIntN(317, v5);
FuzzerInjectionPoint(4);