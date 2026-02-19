
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 extends Uint8Array {

}
FuzzerInjectionPoint(3);
const v2 = new C1();
FuzzerInjectionPoint(4);
const v8 = new SharedArrayBuffer(257, { maxByteLength: 257 });
FuzzerInjectionPoint(5);
const v9 = new Int32Array(v8);
FuzzerInjectionPoint(6);
const t5 = v2.constructor;
FuzzerInjectionPoint(7);
new t5(v9);