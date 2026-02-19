
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = new ArrayBuffer(473, { maxByteLength: 2147483649 });
FuzzerInjectionPoint(2);
const v6 = new Int8Array(v4);
FuzzerInjectionPoint(3);
const v8 = new Float32Array(ArrayBuffer, 473, 473);
FuzzerInjectionPoint(4);
const t3 = v8.constructor;
FuzzerInjectionPoint(5);
new t3(v6);
FuzzerInjectionPoint(6);