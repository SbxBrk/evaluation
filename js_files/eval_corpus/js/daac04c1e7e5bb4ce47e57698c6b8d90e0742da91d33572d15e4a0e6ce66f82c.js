
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F1() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    try {
FuzzerInjectionPoint(4);
        BigUint64Array();
FuzzerInjectionPoint(5);
    } catch(e5) {
FuzzerInjectionPoint(6);
        e5.stack;
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
class C7 extends F1 {

    static get c() {
FuzzerInjectionPoint(11);
    }

    static c = 536870889;

}
FuzzerInjectionPoint(14);
new C7();