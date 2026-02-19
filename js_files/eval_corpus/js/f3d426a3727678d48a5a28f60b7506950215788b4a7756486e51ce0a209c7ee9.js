
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = Array(6);
FuzzerInjectionPoint(2);
v2[54] = 6;
FuzzerInjectionPoint(3);
const v8 = new ArrayBuffer(255, { maxByteLength: 2147483649 });
FuzzerInjectionPoint(4);
const v9 = new Int8Array(v8);
FuzzerInjectionPoint(5);
v9.set(v2);
FuzzerInjectionPoint(6);