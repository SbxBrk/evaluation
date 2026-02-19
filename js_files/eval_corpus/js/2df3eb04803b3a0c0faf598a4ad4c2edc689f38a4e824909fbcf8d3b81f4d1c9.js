
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Uint16Array(1073741824);
FuzzerInjectionPoint(2);
try { Object.values(v2); } catch (e) {}
FuzzerInjectionPoint(3);