
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [53787,-268435456,1,2,684746087,4096];
FuzzerInjectionPoint(2);
class C1 {

    constructor(a3, a4) {
FuzzerInjectionPoint(4);
        try {
FuzzerInjectionPoint(5);
            super.n();
FuzzerInjectionPoint(6);
        } catch(e6) {
FuzzerInjectionPoint(7);
            const t6 = e6.constructor;
FuzzerInjectionPoint(8);
            const v8 = t6();
FuzzerInjectionPoint(9);
            const v9 = v8.constructor;
FuzzerInjectionPoint(10);
            v9.cause = v0;
FuzzerInjectionPoint(11);
            v9(v8, v9);
FuzzerInjectionPoint(12);
        }
FuzzerInjectionPoint(13);
    }

}
FuzzerInjectionPoint(15);
new C1();