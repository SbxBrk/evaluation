
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Uint32Array(709);
FuzzerInjectionPoint(2);
const v3 = v2.join(v2);
FuzzerInjectionPoint(3);
try { v3.toLocaleLowerCase(v3, Uint32Array); } catch (e) {}
FuzzerInjectionPoint(4);
gc({});
FuzzerInjectionPoint(5);