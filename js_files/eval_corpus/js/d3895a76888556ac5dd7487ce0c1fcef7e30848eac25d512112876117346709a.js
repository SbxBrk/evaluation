
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0(a2, a3) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
class C4 {

    constructor(a6, a7) {
FuzzerInjectionPoint(6);
        try {
FuzzerInjectionPoint(7);
            super.asIntN();
FuzzerInjectionPoint(8);
        } catch(e9) {
FuzzerInjectionPoint(9);
            e9.toString = F0;
FuzzerInjectionPoint(10);
            e9.name = e9;
FuzzerInjectionPoint(11);
            e9.stack;
FuzzerInjectionPoint(12);
        }
FuzzerInjectionPoint(13);
    }

}
FuzzerInjectionPoint(15);
new C4(C4, F0);