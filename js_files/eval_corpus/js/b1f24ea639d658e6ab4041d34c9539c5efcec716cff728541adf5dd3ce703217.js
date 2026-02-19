
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
}
FuzzerInjectionPoint(3);
class C1 extends f0 {

    p() {
FuzzerInjectionPoint(5);
        (this >= this).setSeconds();
FuzzerInjectionPoint(6);
    }

}
FuzzerInjectionPoint(8);
const v5 = new C1();
FuzzerInjectionPoint(9);
try { v5.p(v5, v5); } catch (e) {}