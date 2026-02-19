
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

}
FuzzerInjectionPoint(3);
const v6 = new ArrayBuffer(257, { maxByteLength: 257 });
FuzzerInjectionPoint(4);
const v7 = new Int32Array(v6, Int32Array, C1);
FuzzerInjectionPoint(5);
v7.copyWithin(257, 257, 257);