
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = 4096;
FuzzerInjectionPoint(2);
v0++;
FuzzerInjectionPoint(3);
const v3 = new Float32Array(v0);
FuzzerInjectionPoint(4);
const v5 = { 3735770665: -663532.7850352083, ...v3 };
FuzzerInjectionPoint(5);
const v6 = { ...v5 };
FuzzerInjectionPoint(6);