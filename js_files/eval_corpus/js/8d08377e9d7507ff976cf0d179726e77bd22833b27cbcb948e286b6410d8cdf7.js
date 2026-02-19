
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 extends Uint16Array {

}
FuzzerInjectionPoint(3);
const v6 = new ArrayBuffer(16, { maxByteLength: 164 });
FuzzerInjectionPoint(4);
const v8 = new C1(v6);
FuzzerInjectionPoint(5);
const v9 = new Uint8ClampedArray(v6);
FuzzerInjectionPoint(6);
v9.set(v8);