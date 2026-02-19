
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = new ArrayBuffer(723, { maxByteLength: 723 });
FuzzerInjectionPoint(2);
class C6 extends Uint32Array {

}
FuzzerInjectionPoint(4);
const v7 = new C6(v4);
FuzzerInjectionPoint(5);
new Uint8ClampedArray(v7);