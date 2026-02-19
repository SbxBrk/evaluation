
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = { maxByteLength: 2147483649 };
FuzzerInjectionPoint(2);
const v4 = 473 % 473;
FuzzerInjectionPoint(3);
const v5 = new ArrayBuffer(473, v2);
FuzzerInjectionPoint(4);
const v7 = new Int8Array(v5);
FuzzerInjectionPoint(5);
v7.includes(v4);
FuzzerInjectionPoint(6);