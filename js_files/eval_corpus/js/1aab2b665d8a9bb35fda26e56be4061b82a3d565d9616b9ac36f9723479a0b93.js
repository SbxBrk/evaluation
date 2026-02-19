
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = new Int16Array(3712);
FuzzerInjectionPoint(2);
const v5 = v4.join(44626);
FuzzerInjectionPoint(3);
const t2 = (268435456n).constructor;
FuzzerInjectionPoint(4);
t2(v5);
FuzzerInjectionPoint(5);