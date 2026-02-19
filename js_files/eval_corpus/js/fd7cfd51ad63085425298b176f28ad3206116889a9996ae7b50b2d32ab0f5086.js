
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C3 extends Uint32Array {

    constructor(a5, a6, a7) {
FuzzerInjectionPoint(3);
        super(a7);
FuzzerInjectionPoint(4);
        super.includes(256, a6);
FuzzerInjectionPoint(5);
    }

}
FuzzerInjectionPoint(7);
new C3(256, 257, 257);