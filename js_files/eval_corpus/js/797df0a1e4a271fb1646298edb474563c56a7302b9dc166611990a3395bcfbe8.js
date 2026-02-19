
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = new ArrayBuffer(129, { maxByteLength: 256 });
FuzzerInjectionPoint(2);
const v6 = new Uint16Array(v4);
FuzzerInjectionPoint(3);
class C8 {

}
FuzzerInjectionPoint(5);
try { C8.apply(Array, v6); } catch (e) {}