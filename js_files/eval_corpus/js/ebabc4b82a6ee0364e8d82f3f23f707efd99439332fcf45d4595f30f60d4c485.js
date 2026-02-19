
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 extends Date {

}
FuzzerInjectionPoint(3);
const v2 = new C1();
FuzzerInjectionPoint(4);
const v3 = v2.__proto__;
FuzzerInjectionPoint(5);
try { v3.setUTCFullYear(v3, C1, v2, Date); } catch (e) {}