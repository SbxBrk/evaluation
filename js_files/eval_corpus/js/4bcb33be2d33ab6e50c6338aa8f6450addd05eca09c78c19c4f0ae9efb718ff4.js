
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    const v4 = Math.cbrt(a1);
FuzzerInjectionPoint(3);
    return v4 >>> v4;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
class C6 {

    constructor(a8, a9) {
FuzzerInjectionPoint(7);
        this.e(this);
FuzzerInjectionPoint(8);
        this.e(f0, a8);
FuzzerInjectionPoint(9);
        %OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(10);
    }

    e = f0;

}
FuzzerInjectionPoint(13);
const v12 = new C6(f0, C6);
FuzzerInjectionPoint(14);
new C6(v12, C6);