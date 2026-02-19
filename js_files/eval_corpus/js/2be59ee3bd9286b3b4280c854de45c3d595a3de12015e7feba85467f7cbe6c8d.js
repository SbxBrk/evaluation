
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
function f1(a2, a3) {
FuzzerInjectionPoint(4);
    return a3[2147483647];
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
f1(C0, C0);
FuzzerInjectionPoint(7);
class C6 {

    constructor(a8, a9) {
FuzzerInjectionPoint(9);
        this.e(a8, this);
FuzzerInjectionPoint(10);
        %OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(11);
    }

    e = f1;

}
FuzzerInjectionPoint(14);
new C6();
FuzzerInjectionPoint(15);
new C6();