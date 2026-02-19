
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

    constructor(a2) {
FuzzerInjectionPoint(3);
        const v4 = new ArrayBuffer(C0, C0);
FuzzerInjectionPoint(4);
        const v6 = new DataView(v4);
FuzzerInjectionPoint(5);
        return { value: v6 };
FuzzerInjectionPoint(6);
    }

}
FuzzerInjectionPoint(8);
const v8 = new C0(C0);
FuzzerInjectionPoint(9);
d8.serializer.serialize(v8);