
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = { maxByteLength: 2649272740 };
FuzzerInjectionPoint(2);
let v4 = 9;
FuzzerInjectionPoint(3);
v4++;
FuzzerInjectionPoint(4);
const v6 = new SharedArrayBuffer(v4, v3);
FuzzerInjectionPoint(5);
const v8 = new Int8Array(v6);
FuzzerInjectionPoint(6);
const v9 = new Int16Array(v6);
FuzzerInjectionPoint(7);
v8.set(v9);
FuzzerInjectionPoint(8);