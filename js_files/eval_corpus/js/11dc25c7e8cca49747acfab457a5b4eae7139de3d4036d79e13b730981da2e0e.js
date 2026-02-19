
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v5 = new SharedArrayBuffer(491, { maxByteLength: 3721665499 });
FuzzerInjectionPoint(2);
const v6 = new Uint16Array(v5);
FuzzerInjectionPoint(3);
const v12 = new ArrayBuffer(3499, { maxByteLength: 65537 });
FuzzerInjectionPoint(4);
const v13 = new Float32Array(v12);
FuzzerInjectionPoint(5);
v13.set(v6);
FuzzerInjectionPoint(6);