
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
new Uint8Array(536870912);
FuzzerInjectionPoint(2);
const v5 = new Float32Array(54166);
FuzzerInjectionPoint(3);
v5[20102] = v5;
FuzzerInjectionPoint(4);