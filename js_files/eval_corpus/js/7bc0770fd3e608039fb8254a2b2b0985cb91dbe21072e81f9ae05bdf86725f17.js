
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new Int32Array(4.0);
FuzzerInjectionPoint(2);
let v4;
FuzzerInjectionPoint(3);
try {
FuzzerInjectionPoint(4);
const t0 = "n";
FuzzerInjectionPoint(5);
v4 = t0(v3);
FuzzerInjectionPoint(6);
} catch (e) {}
FuzzerInjectionPoint(7);
v3[3] = v4;
FuzzerInjectionPoint(8);