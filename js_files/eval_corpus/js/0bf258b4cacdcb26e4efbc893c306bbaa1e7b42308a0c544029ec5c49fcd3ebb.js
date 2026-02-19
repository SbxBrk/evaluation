
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C2 {

    constructor(a4, a5) {
FuzzerInjectionPoint(3);
        const v10 = new SharedArrayBuffer(3, { maxByteLength: 3366820015 });
FuzzerInjectionPoint(4);
        const v12 = new Int8Array(v10);
FuzzerInjectionPoint(5);
        v12.includes(a5);
FuzzerInjectionPoint(6);
    }

}
FuzzerInjectionPoint(8);
const v14 = new C2();
FuzzerInjectionPoint(9);
const t8 = v14.constructor;
FuzzerInjectionPoint(10);
new t8(-27791, -27791);
FuzzerInjectionPoint(11);
new C2(C2, -28.792705896982625);