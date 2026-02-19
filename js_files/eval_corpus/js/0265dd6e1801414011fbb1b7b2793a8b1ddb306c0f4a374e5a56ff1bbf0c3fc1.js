
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new Uint8ClampedArray(6);
FuzzerInjectionPoint(2);
class C4 extends Int16Array {

    constructor(a6, a7) {
FuzzerInjectionPoint(4);
        super(v3);
FuzzerInjectionPoint(5);
    }

}
FuzzerInjectionPoint(7);
new C4(Uint8ClampedArray, C4);