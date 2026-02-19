
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 extends Uint32Array {

}
FuzzerInjectionPoint(3);
const v4 = new SharedArrayBuffer(16);
FuzzerInjectionPoint(4);
const v6 = new Float32Array(v4);
FuzzerInjectionPoint(5);
const v7 = new C1(v4);
FuzzerInjectionPoint(6);
v7.set(v6);