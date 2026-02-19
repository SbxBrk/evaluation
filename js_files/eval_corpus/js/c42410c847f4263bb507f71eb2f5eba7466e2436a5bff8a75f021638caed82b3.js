
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v5 = new ArrayBuffer(255, { maxByteLength: 1312 });
FuzzerInjectionPoint(2);
const v7 = new Int32Array(v5);
FuzzerInjectionPoint(3);
class C8 {

}
FuzzerInjectionPoint(5);
try { C8.apply(39368, v7); } catch (e) {}