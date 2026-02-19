
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-4294967296,-4294967295,1073741824,1903053285,7,7,19010];
FuzzerInjectionPoint(2);
try { JSON.parse(v0); } catch (e) {}
FuzzerInjectionPoint(3);