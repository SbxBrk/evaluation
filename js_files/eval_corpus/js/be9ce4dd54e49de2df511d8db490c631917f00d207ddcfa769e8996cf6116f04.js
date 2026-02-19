
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C4 extends Set {

    constructor(a6, a7, a8, a9) {
FuzzerInjectionPoint(3);
        super();
FuzzerInjectionPoint(4);
        const v12 = new SharedArrayBuffer(123, { maxByteLength: 4096 });
FuzzerInjectionPoint(5);
        const v14 = new Uint16Array(v12);
FuzzerInjectionPoint(6);
        v14.copyWithin(5);
FuzzerInjectionPoint(7);
    }

}
FuzzerInjectionPoint(9);
new C4(5, C4, 5, 4096);