
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Uint16Array();
FuzzerInjectionPoint(2);
class C2 {

    constructor(a4, a5) {
FuzzerInjectionPoint(4);
        try {
FuzzerInjectionPoint(5);
            super.n();
FuzzerInjectionPoint(6);
        } catch(e7) {
FuzzerInjectionPoint(7);
            const t6 = e7.constructor;
FuzzerInjectionPoint(8);
            t6().constructor.isError(v1);
FuzzerInjectionPoint(9);
        }
FuzzerInjectionPoint(10);
    }

}
FuzzerInjectionPoint(12);
new C2(Uint16Array, v1);