
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = ("268435456").repeat(2092);
FuzzerInjectionPoint(2);
const v5 = new Uint8Array(1771087246);
FuzzerInjectionPoint(3);
v5.slice(v3);
FuzzerInjectionPoint(4);