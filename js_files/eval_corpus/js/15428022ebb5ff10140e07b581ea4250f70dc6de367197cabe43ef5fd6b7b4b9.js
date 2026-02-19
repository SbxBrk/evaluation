
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = new ArrayBuffer(512, { maxByteLength: 512 });
FuzzerInjectionPoint(2);
const v6 = new Int16Array(v4);
FuzzerInjectionPoint(3);
new Float64Array(v6);
FuzzerInjectionPoint(4);
new Uint32Array(v6);
FuzzerInjectionPoint(5);