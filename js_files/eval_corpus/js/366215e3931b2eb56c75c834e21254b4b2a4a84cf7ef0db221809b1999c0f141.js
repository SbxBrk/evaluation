
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const t0 = this.TypeError;
FuzzerInjectionPoint(2);
const v3 = t0().toString;
FuzzerInjectionPoint(3);
try { v3(); } catch (e) {}
FuzzerInjectionPoint(4);