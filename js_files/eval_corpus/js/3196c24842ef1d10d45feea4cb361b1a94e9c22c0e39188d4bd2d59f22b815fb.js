
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

    constructor(a3, a4) {
FuzzerInjectionPoint(3);
        const v9 = new SharedArrayBuffer(3, { maxByteLength: 3366820015 });
FuzzerInjectionPoint(4);
        const v11 = new Int8Array(v9);
FuzzerInjectionPoint(5);
        v11.lastIndexOf(a4);
FuzzerInjectionPoint(6);
    }

}
FuzzerInjectionPoint(8);
new C1(C1, -28.792705896982625);