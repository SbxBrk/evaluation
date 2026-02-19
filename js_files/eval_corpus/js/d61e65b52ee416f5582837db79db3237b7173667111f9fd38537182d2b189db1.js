
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v5 = new ArrayBuffer(211, { maxByteLength: 1024 });
FuzzerInjectionPoint(2);
const v6 = new Float64Array(v5);
FuzzerInjectionPoint(3);
const v11 = new ArrayBuffer(255, { maxByteLength: 2147483649 });
FuzzerInjectionPoint(4);
const v12 = new Float32Array(v11);
FuzzerInjectionPoint(5);
v12.set(v6);
FuzzerInjectionPoint(6);