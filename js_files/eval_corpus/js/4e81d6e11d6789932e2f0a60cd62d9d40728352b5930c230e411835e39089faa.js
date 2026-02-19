
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Uint16Array(Uint16Array);
FuzzerInjectionPoint(2);
const v6 = new SharedArrayBuffer(257, { maxByteLength: 65536 });
FuzzerInjectionPoint(3);
const v8 = new Float32Array(v6);
FuzzerInjectionPoint(4);
const t3 = v1.constructor;
FuzzerInjectionPoint(5);
new t3(v8);
FuzzerInjectionPoint(6);