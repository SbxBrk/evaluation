
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C2 extends Date {

}
FuzzerInjectionPoint(3);
const v3 = new C2();
FuzzerInjectionPoint(4);
const v5 = v3.toISOString.bind(43);
FuzzerInjectionPoint(5);
try { v5(); } catch (e) {}