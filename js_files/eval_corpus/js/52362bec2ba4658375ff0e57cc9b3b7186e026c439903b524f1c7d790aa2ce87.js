
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v5 = new ArrayBuffer(129, { maxByteLength: 268435456 });
FuzzerInjectionPoint(2);
const v6 = new Int16Array(v5);
FuzzerInjectionPoint(3);
const v7 = [194.51384385818892];
FuzzerInjectionPoint(4);
v7[0] = v7;
FuzzerInjectionPoint(5);
v6.set(v7);
FuzzerInjectionPoint(6);