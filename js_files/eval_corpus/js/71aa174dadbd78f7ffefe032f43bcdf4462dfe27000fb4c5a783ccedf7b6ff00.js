
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [1728077162,65535,12,268435440,-9223372036854775807,3,-1095935288];
FuzzerInjectionPoint(2);
const v6 = new ArrayBuffer(129, { maxByteLength: 268435456 });
FuzzerInjectionPoint(3);
const v7 = new Int16Array(v6);
FuzzerInjectionPoint(4);
v7.set(v0);
FuzzerInjectionPoint(5);