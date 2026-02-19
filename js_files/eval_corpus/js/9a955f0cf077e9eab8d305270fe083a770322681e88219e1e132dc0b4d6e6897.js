
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new BigInt64Array();
FuzzerInjectionPoint(2);
const v3 = new Float32Array();
FuzzerInjectionPoint(3);
function f4(a5, a6) {
FuzzerInjectionPoint(4);
    a5[16];
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
f4(v1);
FuzzerInjectionPoint(7);
class C9 {

    constructor(a11, a12) {
FuzzerInjectionPoint(9);
        this.e(v3);
FuzzerInjectionPoint(10);
        %OptimizeFunctionOnNextCall(f4);
FuzzerInjectionPoint(11);
        f4(this);
FuzzerInjectionPoint(12);
    }

    e = f4;

}
FuzzerInjectionPoint(15);
new C9();