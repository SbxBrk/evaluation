
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C6 {

    static set d(a8) {
FuzzerInjectionPoint(3);
        super[1735309210n];
FuzzerInjectionPoint(4);
    }

}
FuzzerInjectionPoint(6);
class C10 {

    #c = -5.778519726857723;

    static {
FuzzerInjectionPoint(9);
        try {
FuzzerInjectionPoint(10);
            this.#c;
FuzzerInjectionPoint(11);
        } catch(e13) {
FuzzerInjectionPoint(12);
        }
FuzzerInjectionPoint(13);
    }

    m(a15, a16, a17, a18) {
FuzzerInjectionPoint(15);
        this.#c = a18;
FuzzerInjectionPoint(16);
    }

}
FuzzerInjectionPoint(18);
const v19 = new C10();
FuzzerInjectionPoint(19);
C10[7] >>>= -5.778519726857723;
FuzzerInjectionPoint(20);
v19["m"]();