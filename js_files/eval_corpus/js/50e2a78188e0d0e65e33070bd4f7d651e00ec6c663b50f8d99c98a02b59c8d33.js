
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v6 = new ArrayBuffer(8, { maxByteLength: 8 });
FuzzerInjectionPoint(2);
const v8 = new Int16Array(v6);
FuzzerInjectionPoint(3);
class C9 extends Set {

}
FuzzerInjectionPoint(5);
try { C9.apply(-39364n, v8); } catch (e) {}