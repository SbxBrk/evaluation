
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
try {
FuzzerInjectionPoint(2);
const t0 = "a";
FuzzerInjectionPoint(3);
t0(false);
FuzzerInjectionPoint(4);
} catch (e) {}
FuzzerInjectionPoint(5);
const v5 = new Float32Array(129);
FuzzerInjectionPoint(6);
v5[58];
FuzzerInjectionPoint(7);
const v9 = new Uint16Array(6);
FuzzerInjectionPoint(8);
v9[3];
FuzzerInjectionPoint(9);