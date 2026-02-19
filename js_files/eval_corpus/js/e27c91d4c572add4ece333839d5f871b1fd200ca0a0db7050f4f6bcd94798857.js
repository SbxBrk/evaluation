
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

    constructor(a2) {
FuzzerInjectionPoint(3);
        const v4 = new ArrayBuffer(a2, ArrayBuffer);
FuzzerInjectionPoint(4);
        const v6 = new DataView(v4);
FuzzerInjectionPoint(5);
        return { value: v6 };
FuzzerInjectionPoint(6);
    }

}
FuzzerInjectionPoint(8);
const v8 = new C0();
FuzzerInjectionPoint(9);
const v10 = d8.serializer;
FuzzerInjectionPoint(10);
const t9 = v10.serialize;
FuzzerInjectionPoint(11);
v10.deserialize(t9(v8));