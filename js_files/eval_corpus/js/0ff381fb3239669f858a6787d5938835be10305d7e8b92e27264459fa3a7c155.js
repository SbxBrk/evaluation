
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v1 = -4294967297n / -4294967297n;
FuzzerInjectionPoint(2);
v1--;
FuzzerInjectionPoint(3);
const v7 = new SharedArrayBuffer(106, { maxByteLength: 65536 });
FuzzerInjectionPoint(4);
const v9 = new BigUint64Array(v7);
FuzzerInjectionPoint(5);
v9.indexOf(v1);
FuzzerInjectionPoint(6);