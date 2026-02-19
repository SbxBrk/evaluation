
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

    constructor(a2) {
FuzzerInjectionPoint(3);
        ArrayBuffer.maxByteLength = ArrayBuffer;
FuzzerInjectionPoint(4);
        const v4 = new ArrayBuffer(a2, ArrayBuffer);
FuzzerInjectionPoint(5);
        const v6 = new DataView(v4);
FuzzerInjectionPoint(6);
        return { value: v6 };
FuzzerInjectionPoint(7);
    }

}
FuzzerInjectionPoint(9);
const v8 = new C0(C0);
FuzzerInjectionPoint(10);
const v10 = d8.serializer;
FuzzerInjectionPoint(11);
const t10 = v10.serialize;
FuzzerInjectionPoint(12);
v10.deserialize(t10(v8));