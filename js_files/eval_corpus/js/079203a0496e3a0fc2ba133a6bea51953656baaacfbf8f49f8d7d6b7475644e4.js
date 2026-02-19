
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v7 = new ArrayBuffer(6, { maxByteLength: 512 });
FuzzerInjectionPoint(2);
const v8 = new Int32Array(v7);
FuzzerInjectionPoint(3);
const v12 = new SharedArrayBuffer(3389, { maxByteLength: 2147483648 });
FuzzerInjectionPoint(4);
const v13 = new Float32Array(v12);
FuzzerInjectionPoint(5);
v13.set(v8);
FuzzerInjectionPoint(6);