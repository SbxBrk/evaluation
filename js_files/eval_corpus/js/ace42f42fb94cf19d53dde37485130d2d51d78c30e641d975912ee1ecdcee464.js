
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C2 extends Date {

}
FuzzerInjectionPoint(3);
const v3 = new C2();
FuzzerInjectionPoint(4);
const v4 = v3.getYear;
FuzzerInjectionPoint(5);
try { v4.apply(-4.0); } catch (e) {}