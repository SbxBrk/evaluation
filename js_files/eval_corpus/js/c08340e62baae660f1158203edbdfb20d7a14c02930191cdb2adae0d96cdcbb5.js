
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
class C2 extends F0 {

    m(a4, a5) {
FuzzerInjectionPoint(6);
        class C6 {

            [C6] = F0;

        }
FuzzerInjectionPoint(9);
    }

}
FuzzerInjectionPoint(11);
const v7 = new C2();
FuzzerInjectionPoint(12);
try { v7.m(C2, F0); } catch (e) {}