
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new Uint8Array(6);
FuzzerInjectionPoint(2);
v3.unit = v3;
FuzzerInjectionPoint(3);
try { (1).toLocaleString(undefined, v3); } catch (e) {}
FuzzerInjectionPoint(4);