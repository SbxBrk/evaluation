
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v5 = new ArrayBuffer(10, { maxByteLength: 779 });
FuzzerInjectionPoint(2);
const v7 = new Float32Array(v5);
FuzzerInjectionPoint(3);
v7[1] = v7;
FuzzerInjectionPoint(4);
v7.includes(NaN);
FuzzerInjectionPoint(5);