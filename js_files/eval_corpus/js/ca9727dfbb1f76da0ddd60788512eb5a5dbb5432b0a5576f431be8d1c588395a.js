
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

}
FuzzerInjectionPoint(3);
const v4 = new BigInt64Array(4);
FuzzerInjectionPoint(4);
const v9 = new SharedArrayBuffer(212, { maxByteLength: 212 });
FuzzerInjectionPoint(5);
const v11 = new BigUint64Array(v9);
FuzzerInjectionPoint(6);
v11.set(v4);