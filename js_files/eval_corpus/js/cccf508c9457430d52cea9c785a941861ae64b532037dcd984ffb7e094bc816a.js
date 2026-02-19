
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = this.d8.profiler;
FuzzerInjectionPoint(2);
try { v2.setOnProfileEndListener(); } catch (e) {}
FuzzerInjectionPoint(3);