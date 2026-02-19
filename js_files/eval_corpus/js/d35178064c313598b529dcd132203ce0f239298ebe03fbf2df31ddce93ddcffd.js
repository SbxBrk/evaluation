
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 extends null {

}
FuzzerInjectionPoint(3);
try { new C1(); } catch (e) {}