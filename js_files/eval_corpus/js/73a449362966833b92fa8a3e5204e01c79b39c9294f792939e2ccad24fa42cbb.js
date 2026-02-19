
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v5 = new ArrayBuffer(10, { maxByteLength: 779 });
FuzzerInjectionPoint(2);
const v6 = new Uint32Array(v5);
FuzzerInjectionPoint(3);
const v9 = new ArrayBuffer(129, { maxByteLength: 129 });
FuzzerInjectionPoint(4);
const v11 = new Float64Array(v9);
FuzzerInjectionPoint(5);
v11.set(v6);
FuzzerInjectionPoint(6);