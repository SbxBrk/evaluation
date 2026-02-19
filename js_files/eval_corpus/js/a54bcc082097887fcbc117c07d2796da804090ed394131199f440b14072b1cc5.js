
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
const v1 = C0.propertyIsEnumerable(C0, C0, C0, C0);
FuzzerInjectionPoint(4);
const v6 = new SharedArrayBuffer(106, { maxByteLength: 65536 });
FuzzerInjectionPoint(5);
const v8 = new BigUint64Array(v6);
FuzzerInjectionPoint(6);
v8.fill(v1);