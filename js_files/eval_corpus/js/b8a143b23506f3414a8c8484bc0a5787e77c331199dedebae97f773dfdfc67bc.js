
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v1;
FuzzerInjectionPoint(2);
try {
FuzzerInjectionPoint(3);
const t0 = 144;
FuzzerInjectionPoint(4);
v1 = t0(144, 144, 144, 144);
FuzzerInjectionPoint(5);
} catch (e) {}
FuzzerInjectionPoint(6);
const v4 = new Float64Array(129);
FuzzerInjectionPoint(7);
v4[9] = v1;
FuzzerInjectionPoint(8);