
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new FinalizationRegistry(Date);
FuzzerInjectionPoint(2);
const v4 = v3.unregister;
FuzzerInjectionPoint(3);
try { v4.apply(3744); } catch (e) {}
FuzzerInjectionPoint(4);