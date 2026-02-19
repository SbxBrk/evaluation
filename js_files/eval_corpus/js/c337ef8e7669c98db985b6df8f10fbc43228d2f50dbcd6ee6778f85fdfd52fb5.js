
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

    constructor(a3, a4) {
FuzzerInjectionPoint(3);
        try {
FuzzerInjectionPoint(4);
            super.p();
FuzzerInjectionPoint(5);
        } catch(e6) {
FuzzerInjectionPoint(6);
            e6.constructor = URIError;
FuzzerInjectionPoint(7);
            const t6 = e6.constructor;
FuzzerInjectionPoint(8);
            this.b = t6();
FuzzerInjectionPoint(9);
        }
FuzzerInjectionPoint(10);
    }

}
FuzzerInjectionPoint(12);
const v9 = new C1();
FuzzerInjectionPoint(13);
d8.serializer.serialize(v9);