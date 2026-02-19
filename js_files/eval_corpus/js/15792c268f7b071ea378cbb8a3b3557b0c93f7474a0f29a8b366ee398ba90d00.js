
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = 1000 >>> 1000;
FuzzerInjectionPoint(2);
const v5 = new SharedArrayBuffer(v1, { maxByteLength: 693 });
FuzzerInjectionPoint(3);
const v7 = new Int16Array(v5);
FuzzerInjectionPoint(4);
v7.reverse();
FuzzerInjectionPoint(5);