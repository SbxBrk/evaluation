
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new BigInt64Array();
FuzzerInjectionPoint(2);
const v3 = new Float32Array();
FuzzerInjectionPoint(3);
function f4(a5, a6) {
FuzzerInjectionPoint(4);
    a5.byteLength;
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
        this.e(v3);
FuzzerInjectionPoint(11);
        %OptimizeFunctionOnNextCall(f4);
FuzzerInjectionPoint(12);
        f4(this);
FuzzerInjectionPoint(13);
    }

    e = f4;

}
FuzzerInjectionPoint(16);
new C9();