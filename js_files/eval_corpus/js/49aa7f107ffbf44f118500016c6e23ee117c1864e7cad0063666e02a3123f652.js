
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Float32Array(8);
FuzzerInjectionPoint(2);
v2[4] = v2;
FuzzerInjectionPoint(3);
const v8 = new ArrayBuffer(1022, { maxByteLength: 268435456 });
FuzzerInjectionPoint(4);
const v9 = new Int16Array(v8);
FuzzerInjectionPoint(5);
v9.set(v2);
FuzzerInjectionPoint(6);