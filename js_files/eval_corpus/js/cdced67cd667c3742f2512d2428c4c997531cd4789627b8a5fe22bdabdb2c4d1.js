
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = this.DataView;
FuzzerInjectionPoint(2);
try { new v3(1024, 3.0); } catch (e) {}
FuzzerInjectionPoint(3);