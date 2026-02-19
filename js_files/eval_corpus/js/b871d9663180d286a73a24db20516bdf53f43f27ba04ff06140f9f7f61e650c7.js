
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = Math.sign();
FuzzerInjectionPoint(2);
const v3 = Number.isNaN(v1);
FuzzerInjectionPoint(3);
const v8 = new ArrayBuffer(14, { maxByteLength: 180 });
FuzzerInjectionPoint(4);
const v10 = new Int32Array(v8, v1, v3);
FuzzerInjectionPoint(5);
v10.indexOf();
FuzzerInjectionPoint(6);