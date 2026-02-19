
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = Uint8Array.bind(Uint8Array, Uint8Array);
FuzzerInjectionPoint(2);
try { v2.from("function"); } catch (e) {}
FuzzerInjectionPoint(3);