
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Uint16Array(Uint16Array, Uint16Array);
FuzzerInjectionPoint(2);
const v6 = new SharedArrayBuffer(257, { maxByteLength: 65536 });
FuzzerInjectionPoint(3);
const v8 = new Float32Array(v6);
FuzzerInjectionPoint(4);
v8[10] = v8;
FuzzerInjectionPoint(5);
const t4 = v1.constructor;
FuzzerInjectionPoint(6);
new t4(v8);
FuzzerInjectionPoint(7);