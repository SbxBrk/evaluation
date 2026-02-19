
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
function f1(a2, a3) {
FuzzerInjectionPoint(4);
    const v4 = a2.isPrototypeOf(a2);
FuzzerInjectionPoint(5);
    class C5 {

    }
FuzzerInjectionPoint(7);
    function f6(a7, a8) {
FuzzerInjectionPoint(8);
        return v4;
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    return {};
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
const v10 = f1(C0);
FuzzerInjectionPoint(13);
class C11 {

    constructor(a13, a14) {
FuzzerInjectionPoint(15);
        this.e(a13);
FuzzerInjectionPoint(16);
        %OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(17);
    }

    e = f1;

}
FuzzerInjectionPoint(20);
new C11(v10);
FuzzerInjectionPoint(21);
new C11(C0);