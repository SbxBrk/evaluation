
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    const v3 = a1.isPrototypeOf(a1);
FuzzerInjectionPoint(3);
    try { v3.trim(); } catch (e) {}
FuzzerInjectionPoint(4);
    return f0;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
class C5 {

    constructor(a7, a8) {
FuzzerInjectionPoint(8);
        this.e(C5);
FuzzerInjectionPoint(9);
        f0(this);
FuzzerInjectionPoint(10);
        %OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(11);
    }

    e = f0;

}
FuzzerInjectionPoint(14);
new C5(C5, f0);
FuzzerInjectionPoint(15);
new C5();