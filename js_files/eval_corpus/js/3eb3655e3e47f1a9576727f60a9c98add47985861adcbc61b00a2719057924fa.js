
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Int16Array(104);
FuzzerInjectionPoint(2);
class C4 extends Uint8Array {

    constructor(a6, a7, a8) {
FuzzerInjectionPoint(4);
        super();
FuzzerInjectionPoint(5);
        new Uint8Array(v2);
FuzzerInjectionPoint(6);
    }

}
FuzzerInjectionPoint(8);
new C4(104, C4, Uint8Array);