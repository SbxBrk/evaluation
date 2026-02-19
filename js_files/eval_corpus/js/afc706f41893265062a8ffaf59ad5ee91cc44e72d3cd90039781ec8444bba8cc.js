
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = Float64Array.from(Float64Array);
FuzzerInjectionPoint(2);
const v7 = new SharedArrayBuffer(3936, { maxByteLength: 2147483647 });
FuzzerInjectionPoint(3);
const v8 = new Int32Array(v7);
FuzzerInjectionPoint(4);
v8.set(v1);
FuzzerInjectionPoint(5);