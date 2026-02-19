
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = ("268435456").repeat(8);
FuzzerInjectionPoint(2);
const v4 = new Uint8Array("268435456");
FuzzerInjectionPoint(3);
v4.slice(v2);
FuzzerInjectionPoint(4);