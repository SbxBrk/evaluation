
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

    constructor(a2, a3) {
FuzzerInjectionPoint(3);
        const v5 = new Date();
FuzzerInjectionPoint(4);
        return v5;
FuzzerInjectionPoint(5);
    }

}
FuzzerInjectionPoint(7);
const v6 = new C0();
FuzzerInjectionPoint(8);
d8.serializer.serialize(v6);