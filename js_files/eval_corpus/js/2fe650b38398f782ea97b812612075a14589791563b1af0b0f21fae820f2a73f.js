
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = new ArrayBuffer(7, { maxByteLength: 16 });
FuzzerInjectionPoint(2);
const v6 = new Uint8Array(v4);
FuzzerInjectionPoint(3);
class C7 {

}
FuzzerInjectionPoint(5);
const v9 = new Uint16Array(v6, 7, 7);
FuzzerInjectionPoint(6);
const t5 = v9.constructor;
FuzzerInjectionPoint(7);
new t5(v6);
FuzzerInjectionPoint(8);
Reflect.construct(C7, v6);