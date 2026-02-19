
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = FinalizationRegistry.prototype;
FuzzerInjectionPoint(2);
try { v1.unregister(FinalizationRegistry); } catch (e) {}
FuzzerInjectionPoint(3);