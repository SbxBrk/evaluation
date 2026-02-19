
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new SharedArrayBuffer();
FuzzerInjectionPoint(2);
const v3 = v2.grow;
FuzzerInjectionPoint(3);
try { v3.apply(-5.0); } catch (e) {}
FuzzerInjectionPoint(4);