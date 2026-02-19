
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new Uint8ClampedArray(40340);
FuzzerInjectionPoint(2);
class C4 extends Int16Array {

    constructor(a6, a7) {

        super(v3);

    }

}
FuzzerInjectionPoint(7);
new C4(Uint8ClampedArray, Uint8ClampedArray);