
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
const v5 = new SharedArrayBuffer(C0, { maxByteLength: 257 });
FuzzerInjectionPoint(4);
const v6 = new Int32Array(v5);
FuzzerInjectionPoint(5);
v6.reverse();