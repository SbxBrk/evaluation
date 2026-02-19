
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v5 = new ArrayBuffer(129, { maxByteLength: 129 });
FuzzerInjectionPoint(2);
const v7 = new Float64Array(v5);
FuzzerInjectionPoint(3);
const v9 = new Int16Array(Float32Array);
FuzzerInjectionPoint(4);
v7.set(v9);
FuzzerInjectionPoint(5);