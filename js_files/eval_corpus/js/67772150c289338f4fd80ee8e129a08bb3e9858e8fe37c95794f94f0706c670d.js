
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new ArrayBuffer(ArrayBuffer, ArrayBuffer);
FuzzerInjectionPoint(2);
const v3 = new Uint8Array(v1);
FuzzerInjectionPoint(3);
class C4 {

}
FuzzerInjectionPoint(5);
v1.transfer();
FuzzerInjectionPoint(6);
Reflect.construct(C4, v3);