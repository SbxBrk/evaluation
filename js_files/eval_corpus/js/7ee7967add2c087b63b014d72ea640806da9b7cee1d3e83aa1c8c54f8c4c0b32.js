
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 extends Uint16Array {

    constructor(a3, a4, a5) {
FuzzerInjectionPoint(3);
        super();
FuzzerInjectionPoint(4);
        try {
FuzzerInjectionPoint(5);
            super();
FuzzerInjectionPoint(6);
        } catch(e6) {
FuzzerInjectionPoint(7);
        }
FuzzerInjectionPoint(8);
    }

}
FuzzerInjectionPoint(10);
new C1(Uint16Array, Uint16Array, Uint16Array);