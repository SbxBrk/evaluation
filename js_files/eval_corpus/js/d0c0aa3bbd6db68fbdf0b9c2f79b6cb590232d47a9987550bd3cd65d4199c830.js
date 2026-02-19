
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v5 = new SharedArrayBuffer(95, { maxByteLength: 374 });
FuzzerInjectionPoint(2);
const v6 = new Float64Array(v5);
FuzzerInjectionPoint(3);
const v8 = new Uint8ClampedArray(v5);
FuzzerInjectionPoint(4);
v8.set(v6);
FuzzerInjectionPoint(5);