
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
const v5 = new SharedArrayBuffer(21, { maxByteLength: 21 });
FuzzerInjectionPoint(4);
const v7 = new Float32Array(v5);
FuzzerInjectionPoint(5);
class C9 extends Set {

}
FuzzerInjectionPoint(7);
try { C9.apply(C0, v7); } catch (e) {}