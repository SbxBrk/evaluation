
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [64.90855148896253,868.3583482609845];
FuzzerInjectionPoint(2);
const v3 = { maxByteLength: 1073741824 };
FuzzerInjectionPoint(3);
const v5 = new Float64Array(v0);
FuzzerInjectionPoint(4);
const v7 = new SharedArrayBuffer(491, v3);
FuzzerInjectionPoint(5);
const v9 = new Uint8ClampedArray(v7);
FuzzerInjectionPoint(6);
v9.set(v5);
FuzzerInjectionPoint(7);