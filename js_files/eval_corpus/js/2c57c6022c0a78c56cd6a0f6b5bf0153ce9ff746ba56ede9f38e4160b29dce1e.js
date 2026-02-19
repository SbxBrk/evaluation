
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Float64Array(15);
FuzzerInjectionPoint(2);
v2[14] = v2;
FuzzerInjectionPoint(3);
const v7 = new SharedArrayBuffer(1205, { maxByteLength: 389533262 });
FuzzerInjectionPoint(4);
const v9 = new Int8Array(v7);
FuzzerInjectionPoint(5);
v9.set(v2);
FuzzerInjectionPoint(6);