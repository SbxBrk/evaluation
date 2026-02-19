
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    3n / -9223372036854775808n;
FuzzerInjectionPoint(3);
    return -9223372036854775808n;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
class C6 {

    constructor(a8, a9) {
FuzzerInjectionPoint(7);
        this.e();
FuzzerInjectionPoint(8);
        this.e(C6, a8, C6, C6);
FuzzerInjectionPoint(9);
        %OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(10);
        f0();
FuzzerInjectionPoint(11);
    }

    e = f0;

}
FuzzerInjectionPoint(14);
new C6();