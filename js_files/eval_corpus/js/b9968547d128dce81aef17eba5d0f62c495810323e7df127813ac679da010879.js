
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C2 extends Uint8ClampedArray {

    constructor(a4, a5) {
FuzzerInjectionPoint(3);
        super();
FuzzerInjectionPoint(4);
        try {
FuzzerInjectionPoint(5);
            const v9 = constructor().Intl.RelativeTimeFormat;
FuzzerInjectionPoint(6);
            v9.style = a5;
FuzzerInjectionPoint(7);
            new v9(v9, v9);
FuzzerInjectionPoint(8);
        } catch(e11) {
FuzzerInjectionPoint(9);
        }
FuzzerInjectionPoint(10);
    }

}
FuzzerInjectionPoint(12);
new C2(Uint8ClampedArray, 186);