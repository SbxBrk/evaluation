
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C3 extends Set {

    constructor(a5, a6, a7, a8) {
FuzzerInjectionPoint(3);
        super();
FuzzerInjectionPoint(4);
        const v11 = new SharedArrayBuffer(123, { maxByteLength: 4096 });
FuzzerInjectionPoint(5);
        const v13 = new Uint16Array(v11);
FuzzerInjectionPoint(6);
        v13.copyWithin();
FuzzerInjectionPoint(7);
    }

}
FuzzerInjectionPoint(9);
new C3();