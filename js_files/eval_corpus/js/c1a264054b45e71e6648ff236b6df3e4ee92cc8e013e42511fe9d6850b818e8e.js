
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Uint8ClampedArray(1683, 1683, 1683);
FuzzerInjectionPoint(2);
class C4 {

    toString(a6, a7, a8) {
FuzzerInjectionPoint(4);
        return C4;
FuzzerInjectionPoint(5);
    }

    constructor(a10, a11, a12) {
FuzzerInjectionPoint(7);
        try { v2.copyWithin(1683, a10, a12); } catch (e) {}
FuzzerInjectionPoint(8);
    }

}
FuzzerInjectionPoint(10);
const v14 = new C4(1024, C4, 1683);
FuzzerInjectionPoint(11);
new C4(Uint8ClampedArray, 1024, v14);