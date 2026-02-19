
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v6 = new SharedArrayBuffer(2162, { maxByteLength: 2162 });
FuzzerInjectionPoint(2);
const v7 = new Float64Array(v6);
FuzzerInjectionPoint(3);
v7.constructor = Float32Array;
FuzzerInjectionPoint(4);
v7.slice();
FuzzerInjectionPoint(5);