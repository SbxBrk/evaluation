
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3) {
FuzzerInjectionPoint(2);
    a2.__defineGetter__;
FuzzerInjectionPoint(3);
    return a3;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
class C5 {

    constructor(a7, a8) {
FuzzerInjectionPoint(7);
        const t6 = f1(this, f1);
FuzzerInjectionPoint(8);
        t6(65537);
FuzzerInjectionPoint(9);
        %OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(10);
        f1(this);
FuzzerInjectionPoint(11);
    }

}
FuzzerInjectionPoint(13);
new C5(f1, C5);