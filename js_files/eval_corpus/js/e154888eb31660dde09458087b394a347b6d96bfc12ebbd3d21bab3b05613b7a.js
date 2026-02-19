
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = new ArrayBuffer(10, { maxByteLength: 779 });
FuzzerInjectionPoint(2);
const v6 = new Float32Array(v4);
FuzzerInjectionPoint(3);
const v10 = new ArrayBuffer(129, { maxByteLength: 129 });
FuzzerInjectionPoint(4);
const v12 = new Float64Array(v10);
FuzzerInjectionPoint(5);
v12.set(v6);
FuzzerInjectionPoint(6);