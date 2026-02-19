
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v3 = new Int16Array(7);
FuzzerInjectionPoint(2);
const v4 = ++v3;
FuzzerInjectionPoint(3);
const v9 = new ArrayBuffer(211, { maxByteLength: 1024 });
FuzzerInjectionPoint(4);
const v10 = new Uint8Array(v9);
FuzzerInjectionPoint(5);
v10.lastIndexOf(v4);
FuzzerInjectionPoint(6);