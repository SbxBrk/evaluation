
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0(a2) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    class C4 extends Array {

        2 = C4;

    }
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
const v5 = new F0(F0);
FuzzerInjectionPoint(8);
new F0(v5);
FuzzerInjectionPoint(9);
gc();
FuzzerInjectionPoint(10);
class C9 extends F0 {

}
FuzzerInjectionPoint(12);
new C9();