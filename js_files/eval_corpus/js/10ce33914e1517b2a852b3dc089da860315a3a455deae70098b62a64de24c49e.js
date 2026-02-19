
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

    constructor(a2, a3) {
FuzzerInjectionPoint(3);
        try {
FuzzerInjectionPoint(4);
            a2 instanceof a2;
FuzzerInjectionPoint(5);
        } catch(e5) {
FuzzerInjectionPoint(6);
        }
FuzzerInjectionPoint(7);
    }

}
FuzzerInjectionPoint(9);
const v6 = new C0();
FuzzerInjectionPoint(10);
new C0(v6);