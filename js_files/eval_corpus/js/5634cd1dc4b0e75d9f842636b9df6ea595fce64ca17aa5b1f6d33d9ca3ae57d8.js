
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = [268435456,-37328n];
FuzzerInjectionPoint(2);
try { Uint32Array.from(v2); } catch (e) {}
FuzzerInjectionPoint(3);