
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C2 extends Set {

    constructor(a4, a5, a6, a7) {
FuzzerInjectionPoint(3);
        super();
FuzzerInjectionPoint(4);
        const v9 = new SharedArrayBuffer(2);
FuzzerInjectionPoint(5);
        const v11 = new Uint16Array(v9);
FuzzerInjectionPoint(6);
        v11.copyWithin();
FuzzerInjectionPoint(7);
    }

}
FuzzerInjectionPoint(9);
new C2(C2, 2, 2, 2);