
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
Math.log1p(-1);
FuzzerInjectionPoint(2);
!-1;
FuzzerInjectionPoint(3);
class C4 {

}
FuzzerInjectionPoint(5);
const v5 = new C4();
FuzzerInjectionPoint(6);
try { v5(); } catch (e) {}