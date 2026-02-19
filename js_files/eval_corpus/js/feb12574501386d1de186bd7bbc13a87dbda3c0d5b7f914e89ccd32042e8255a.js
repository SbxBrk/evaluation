
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = Float64Array.from(Float64Array);
FuzzerInjectionPoint(2);
const v8 = new SharedArrayBuffer(3936, { maxByteLength: 2147483647 });
FuzzerInjectionPoint(3);
const v9 = new Int32Array(v8);
FuzzerInjectionPoint(4);
v9.set(v2);
FuzzerInjectionPoint(5);