
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
function f2(a3, a4) {
FuzzerInjectionPoint(4);
    C0.d *= 2;
FuzzerInjectionPoint(5);
    return a3;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
f2();
FuzzerInjectionPoint(8);
class C6 {

    constructor(a8, a9) {
FuzzerInjectionPoint(10);
        this.e(a8, a9, a9, C0, 2);
FuzzerInjectionPoint(11);
        %OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(12);
    }

    e = f2;

}
FuzzerInjectionPoint(15);
new C6(C0, C0);
FuzzerInjectionPoint(16);
new C6();