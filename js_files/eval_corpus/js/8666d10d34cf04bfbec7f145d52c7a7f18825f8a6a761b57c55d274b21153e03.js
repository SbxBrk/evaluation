
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Uint8Array(Uint8Array, Uint8Array, Uint8Array);
FuzzerInjectionPoint(2);
const v3 = new BigInt64Array();
FuzzerInjectionPoint(3);
function f4(a5, a6) {
FuzzerInjectionPoint(4);
    a5.byteLength;
FuzzerInjectionPoint(5);
    return a5;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
f4(v3);
FuzzerInjectionPoint(8);
class C9 {

    constructor(a11, a12) {
FuzzerInjectionPoint(10);
        const t9 = this.e;
FuzzerInjectionPoint(11);
        t9(v1);
FuzzerInjectionPoint(12);
        %OptimizeFunctionOnNextCall(f4);
FuzzerInjectionPoint(13);
        f4(this);
FuzzerInjectionPoint(14);
    }

    e = f4;

}
FuzzerInjectionPoint(17);
new C9();