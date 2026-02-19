
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = BigInt.asUintN(64, -4873n);
FuzzerInjectionPoint(2);
const v8 = new ArrayBuffer(128, { maxByteLength: 3556 });
FuzzerInjectionPoint(3);
const v10 = new BigInt64Array(v8);
FuzzerInjectionPoint(4);
v10.lastIndexOf(v3);
FuzzerInjectionPoint(5);