
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Uint32Array();
FuzzerInjectionPoint(2);
const v3 = new BigInt64Array();
FuzzerInjectionPoint(3);
const v5 = new Float32Array();
FuzzerInjectionPoint(4);
function f6(a7, a8) {
FuzzerInjectionPoint(5);
    a7.byteLength;
FuzzerInjectionPoint(6);
    return a8;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
f6(v1);
FuzzerInjectionPoint(9);
f6(v3);
FuzzerInjectionPoint(10);
class C12 {

    constructor(a14, a15) {
FuzzerInjectionPoint(12);
        this.e(v5);
FuzzerInjectionPoint(13);
        %OptimizeFunctionOnNextCall(f6);
FuzzerInjectionPoint(14);
        f6(this);
FuzzerInjectionPoint(15);
    }

    e = f6;

}
FuzzerInjectionPoint(18);
new C12(v1, v3);