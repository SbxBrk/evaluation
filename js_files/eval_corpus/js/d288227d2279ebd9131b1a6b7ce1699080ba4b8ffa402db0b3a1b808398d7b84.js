
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C2 {

    constructor(a4, a5, a6, a7) {
FuzzerInjectionPoint(3);
        Uint32Array = a5;
FuzzerInjectionPoint(4);
    }

}
FuzzerInjectionPoint(6);
const v8 = new C2("asyncIterator", Uint32Array);

new C2(v8, C2, Uint32Array, Uint32Array);