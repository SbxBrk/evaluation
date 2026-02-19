
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new FinalizationRegistry(Date);
FuzzerInjectionPoint(2);
try { v2(); } catch (e) {}
FuzzerInjectionPoint(3);
gc();
FuzzerInjectionPoint(4);