
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = new ArrayBuffer(257, { maxByteLength: 257 });
FuzzerInjectionPoint(2);
const v6 = (257)[1];
FuzzerInjectionPoint(3);
const v7 = v6 >> v6;
FuzzerInjectionPoint(4);
const v8 = new Int32Array(v4);
FuzzerInjectionPoint(5);
v8.includes(v7);
FuzzerInjectionPoint(6);