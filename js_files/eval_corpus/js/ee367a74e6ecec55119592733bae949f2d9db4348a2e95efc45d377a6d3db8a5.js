
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C3 extends Date {

    constructor(a5, a6, a7) {
FuzzerInjectionPoint(3);
        super();
FuzzerInjectionPoint(4);
        const v12 = new ArrayBuffer(171, { maxByteLength: 619 });
FuzzerInjectionPoint(5);
        v12.slice(ArrayBuffer, a5);
FuzzerInjectionPoint(6);
    }

}
FuzzerInjectionPoint(8);
new C3(12);
FuzzerInjectionPoint(9);
new C3(5);