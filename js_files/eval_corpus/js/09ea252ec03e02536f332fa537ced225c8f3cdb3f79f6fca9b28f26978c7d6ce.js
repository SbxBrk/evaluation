
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = {};
FuzzerInjectionPoint(2);
const v3 = new FinalizationRegistry(Date);
FuzzerInjectionPoint(3);
try { v3.register(v0, v0); } catch (e) {}
FuzzerInjectionPoint(4);