
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    try {
FuzzerInjectionPoint(4);
        class C3 extends BigUint64Array {

            2;

        }
FuzzerInjectionPoint(7);
        new C3();
FuzzerInjectionPoint(8);
    } catch(e5) {
FuzzerInjectionPoint(9);
        e5.stack;
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
class C7 extends F0 {

}
FuzzerInjectionPoint(14);
new C7();