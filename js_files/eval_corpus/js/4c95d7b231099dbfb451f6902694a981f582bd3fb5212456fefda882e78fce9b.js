
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    ("m").endsWith("m");
FuzzerInjectionPoint(3);
    return f0;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
class C5 {

    constructor(a7, a8) {
FuzzerInjectionPoint(7);
        const v9 = this.e(f0, a8, a7);
FuzzerInjectionPoint(8);
        const v10 = this.e();
FuzzerInjectionPoint(9);
        %OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(10);
        f0(v10, v9);
FuzzerInjectionPoint(11);
    }

    e = f0;

}
FuzzerInjectionPoint(14);
new C5();