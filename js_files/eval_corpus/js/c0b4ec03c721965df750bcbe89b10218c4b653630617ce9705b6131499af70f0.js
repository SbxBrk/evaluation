
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
const v3 = { maxByteLength: 1025 };
FuzzerInjectionPoint(4);
const v5 = new ArrayBuffer(249, v3);
FuzzerInjectionPoint(5);
const v7 = new Int8Array(v5, Int8Array, ArrayBuffer);
FuzzerInjectionPoint(6);
class C8 extends C0 {

}
FuzzerInjectionPoint(8);
try { C8.apply(v3, v7); } catch (e) {}