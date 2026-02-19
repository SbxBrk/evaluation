
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Date(4096);
FuzzerInjectionPoint(2);
const v3 = v2.setFullYear;
FuzzerInjectionPoint(3);
try { v3.apply(4096); } catch (e) {}
FuzzerInjectionPoint(4);