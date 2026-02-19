
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Int8Array();
FuzzerInjectionPoint(2);
class C2 {

    constructor(a4, a5) {
FuzzerInjectionPoint(4);
        try {
FuzzerInjectionPoint(5);
            super.asIntN();
FuzzerInjectionPoint(6);
        } catch(e7) {
FuzzerInjectionPoint(7);
            e7.name = a4;
FuzzerInjectionPoint(8);
            e7.stack;
FuzzerInjectionPoint(9);
        }
FuzzerInjectionPoint(10);
    }

}
FuzzerInjectionPoint(12);
const v9 = new C2();
FuzzerInjectionPoint(13);
const t12 = v9.constructor;
FuzzerInjectionPoint(14);
new t12(v1);