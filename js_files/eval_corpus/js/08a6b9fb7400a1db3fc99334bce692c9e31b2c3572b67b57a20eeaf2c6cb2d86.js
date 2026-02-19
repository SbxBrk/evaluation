
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C3 extends Uint8ClampedArray {

    constructor(a5, a6) {
FuzzerInjectionPoint(3);
        super(a6);
FuzzerInjectionPoint(4);
    }

}
FuzzerInjectionPoint(6);
const v7 = new C3(4, 1286);
FuzzerInjectionPoint(7);
const v8 = { ...v7 };
FuzzerInjectionPoint(8);
d8.serializer.serialize(v8);