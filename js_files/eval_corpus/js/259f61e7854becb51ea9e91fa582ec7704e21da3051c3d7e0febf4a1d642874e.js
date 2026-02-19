
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C3 extends Uint16Array {

    10;

    constructor(a5, a6, a7) {
FuzzerInjectionPoint(4);
        super(2991);
FuzzerInjectionPoint(5);
        const v8 = super.buffer;
FuzzerInjectionPoint(6);
        try {
FuzzerInjectionPoint(7);
            new a6(v8, a7);
FuzzerInjectionPoint(8);
        } catch(e10) {
FuzzerInjectionPoint(9);
        }
FuzzerInjectionPoint(10);
    }

}
FuzzerInjectionPoint(12);
new C3(5, Uint16Array, 5);