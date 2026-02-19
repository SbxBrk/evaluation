
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = -45021n - -45021n;
FuzzerInjectionPoint(2);
const v6 = new ArrayBuffer(11, { maxByteLength: 3556 });
FuzzerInjectionPoint(3);
const v8 = new BigInt64Array(v6);
FuzzerInjectionPoint(4);
v8.lastIndexOf(v1);
FuzzerInjectionPoint(5);