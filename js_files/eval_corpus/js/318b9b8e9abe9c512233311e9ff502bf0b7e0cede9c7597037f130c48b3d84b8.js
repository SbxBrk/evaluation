
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = "sign";
FuzzerInjectionPoint(2);
v0 %= v0;
FuzzerInjectionPoint(3);
const v3 = Array(4);
FuzzerInjectionPoint(4);
v3[0] = v0;
FuzzerInjectionPoint(5);
const v6 = new Int32Array(7);
FuzzerInjectionPoint(6);
v6.set(v3);
FuzzerInjectionPoint(7);