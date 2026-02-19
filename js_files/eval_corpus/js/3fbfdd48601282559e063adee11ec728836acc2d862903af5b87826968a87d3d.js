
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [4.158113126333449,1.0,3.9300327408550466e+307,-Infinity];
FuzzerInjectionPoint(2);
const v6 = new ArrayBuffer(129, { maxByteLength: 268435456 });
FuzzerInjectionPoint(3);
v0[5] = 129;
FuzzerInjectionPoint(4);
const v7 = new Int16Array(v6);
FuzzerInjectionPoint(5);
v7.set(v0);
FuzzerInjectionPoint(6);