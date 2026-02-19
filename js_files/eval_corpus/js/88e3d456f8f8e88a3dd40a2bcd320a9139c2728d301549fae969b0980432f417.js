
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = 3;
FuzzerInjectionPoint(2);
const v2 = new Uint8ClampedArray(v0);
FuzzerInjectionPoint(3);
v2[v0 /= 3340];
FuzzerInjectionPoint(4);