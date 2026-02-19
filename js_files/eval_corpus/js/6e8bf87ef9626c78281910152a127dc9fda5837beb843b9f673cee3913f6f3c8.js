
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    const v4 = new Int8Array(a1, a1, a2);
FuzzerInjectionPoint(3);
    v4[487] = v4;
FuzzerInjectionPoint(4);
    return v4;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
const v5 = f0(f0, f0);
FuzzerInjectionPoint(7);
class C6 {

    constructor(a8, a9) {
FuzzerInjectionPoint(9);
        this.e(v5, a8, C6);
FuzzerInjectionPoint(10);
        %OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(11);
        f0(C6, f0);
FuzzerInjectionPoint(12);
    }

    e = f0;

}
FuzzerInjectionPoint(15);
new C6();