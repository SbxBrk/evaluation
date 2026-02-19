
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3) {
FuzzerInjectionPoint(2);
    const t1 = Array(1000);
FuzzerInjectionPoint(3);
    t1.length %= ("boolean").length;
FuzzerInjectionPoint(4);
    return f1;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
f1(1000, 1000);
FuzzerInjectionPoint(7);
class C9 {

    constructor(a11, a12) {
FuzzerInjectionPoint(9);
        this.e();
FuzzerInjectionPoint(10);
        %OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(11);
        f1();
FuzzerInjectionPoint(12);
    }

    e = f1;

}
FuzzerInjectionPoint(15);
new C9();