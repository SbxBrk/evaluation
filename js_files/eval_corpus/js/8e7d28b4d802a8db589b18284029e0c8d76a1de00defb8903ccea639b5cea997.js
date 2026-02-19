
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = new ArrayBuffer(7, { maxByteLength: 2164 });
FuzzerInjectionPoint(2);
v4.resize();
FuzzerInjectionPoint(3);
const v7 = new Uint8Array(v4);
FuzzerInjectionPoint(4);
class C8 {

}
FuzzerInjectionPoint(6);
Reflect.construct(C8, v7);