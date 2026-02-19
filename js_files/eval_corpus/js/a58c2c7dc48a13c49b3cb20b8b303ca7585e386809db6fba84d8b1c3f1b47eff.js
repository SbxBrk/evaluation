
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = /(KiJ)/msg;
FuzzerInjectionPoint(2);
const v6 = new ArrayBuffer(v0, { maxByteLength: 8 });
FuzzerInjectionPoint(3);
const v8 = new Int16Array(v6);
FuzzerInjectionPoint(4);
class C9 extends Set {

}
FuzzerInjectionPoint(6);
try { C9.apply(-39364n, v8); } catch (e) {}