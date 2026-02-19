
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 extends Uint8Array {

}
FuzzerInjectionPoint(3);
const v2 = new C1();
FuzzerInjectionPoint(4);
const v5 = ({}).__defineSetter__;
FuzzerInjectionPoint(5);
try { v5.apply("unshift", v2); } catch (e) {}