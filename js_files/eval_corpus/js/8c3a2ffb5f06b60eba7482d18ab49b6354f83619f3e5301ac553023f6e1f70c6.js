
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
try { new Date(34.91011343412788, 34.91011343412788, 2.0, -16n); } catch (e) {}
FuzzerInjectionPoint(2);