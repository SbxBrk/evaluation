
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = new SharedArrayBuffer(8, { maxByteLength: 8 });
FuzzerInjectionPoint(2);
const v6 = new Float32Array(v4);
FuzzerInjectionPoint(3);
v6[1] = v6;
FuzzerInjectionPoint(4);
const v8 = new Int8Array(v6, 8);
FuzzerInjectionPoint(5);
const t4 = v8.constructor;
FuzzerInjectionPoint(6);
new t4(v6);
FuzzerInjectionPoint(7);