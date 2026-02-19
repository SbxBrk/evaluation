
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new BigInt64Array();
FuzzerInjectionPoint(2);
const v3 = new Float32Array();
FuzzerInjectionPoint(3);
function f4(a5, a6) {
FuzzerInjectionPoint(4);
    a5.byteOffset;
FuzzerInjectionPoint(5);
    return a6;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
f4(v1);
FuzzerInjectionPoint(8);
class C9 {

    constructor(a11, a12) {
FuzzerInjectionPoint(10);
        const v13 = this.constructor;
FuzzerInjectionPoint(11);
        try { new v13(this, v13, a12, a12, a11); } catch (e) {}
FuzzerInjectionPoint(12);
        this.e(v3);
FuzzerInjectionPoint(13);
    }

    e = f4;

}
FuzzerInjectionPoint(16);
new C9();