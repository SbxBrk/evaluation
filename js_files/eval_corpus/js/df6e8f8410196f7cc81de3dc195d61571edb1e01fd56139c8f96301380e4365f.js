
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 extends Array {

    constructor(a3, a4) {
FuzzerInjectionPoint(3);
        for (let i = 0; i < 5; i++) {
FuzzerInjectionPoint(4);
            const v7 = new Uint32Array(3127);
FuzzerInjectionPoint(5);
            function f9() {
FuzzerInjectionPoint(6);
                return v7;
FuzzerInjectionPoint(7);
            }
FuzzerInjectionPoint(8);
            try {
FuzzerInjectionPoint(9);
                super.n();
FuzzerInjectionPoint(10);
            } catch(e11) {
FuzzerInjectionPoint(11);
            }
FuzzerInjectionPoint(12);
            [BigInt64Array,f9,...BigInt64Array] = f9();
FuzzerInjectionPoint(13);
        }
FuzzerInjectionPoint(14);
        super();
FuzzerInjectionPoint(15);
    }

}
FuzzerInjectionPoint(17);
new C1(C1, Array);