
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = Array(127);
FuzzerInjectionPoint(2);
v3[0] = -832101.9927012936;
FuzzerInjectionPoint(3);
const v9 = new ArrayBuffer(255, { maxByteLength: 2147483649 });
FuzzerInjectionPoint(4);
const v10 = new Int8Array(v9);
FuzzerInjectionPoint(5);
v10.set(v3);
FuzzerInjectionPoint(6);