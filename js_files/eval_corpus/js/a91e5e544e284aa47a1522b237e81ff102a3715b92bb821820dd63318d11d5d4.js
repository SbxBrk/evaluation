
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
function f1(a2, a3) {
FuzzerInjectionPoint(4);
    a2.d = a2;
FuzzerInjectionPoint(5);
    f1.isPrototypeOf(a2);
FuzzerInjectionPoint(6);
    return a3;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
f1(C0);
FuzzerInjectionPoint(9);
class C6 {

    constructor(a8, a9) {
FuzzerInjectionPoint(11);
        f1(this);
FuzzerInjectionPoint(12);
        %OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(13);
    }

}
FuzzerInjectionPoint(15);
new C6();
FuzzerInjectionPoint(16);
new C6();