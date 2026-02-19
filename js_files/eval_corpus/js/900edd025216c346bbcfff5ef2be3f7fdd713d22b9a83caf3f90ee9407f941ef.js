
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = ({}).__defineSetter__;
FuzzerInjectionPoint(2);
try { v2.apply("6r"); } catch (e) {}
FuzzerInjectionPoint(3);