
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
const v5 = new ArrayBuffer(4, { maxByteLength: 4 });
FuzzerInjectionPoint(4);
const v7 = new BigUint64Array(v5);
FuzzerInjectionPoint(5);
const v8 = v7.subarray(C0, C0);
FuzzerInjectionPoint(6);
v8.fill(v8);