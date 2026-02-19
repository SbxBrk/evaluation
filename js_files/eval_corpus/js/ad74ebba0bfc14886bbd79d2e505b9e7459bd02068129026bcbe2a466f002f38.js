
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Uint16Array(9);
FuzzerInjectionPoint(2);
const v8 = new ArrayBuffer(3499, { maxByteLength: 65537 });
FuzzerInjectionPoint(3);
const v9 = new Float32Array(v8);
FuzzerInjectionPoint(4);
v9.set(v2);
FuzzerInjectionPoint(5);