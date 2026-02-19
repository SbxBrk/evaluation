
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [];
FuzzerInjectionPoint(2);
v0[1073741823] = 512;
FuzzerInjectionPoint(3);
try { JSON.stringify(v0); } catch (e) {}
FuzzerInjectionPoint(4);