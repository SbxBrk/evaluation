
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

}
FuzzerInjectionPoint(3);
function f2(a3, a4) {
FuzzerInjectionPoint(4);
    a3.isPrototypeOf(a4, a3);
FuzzerInjectionPoint(5);
    Math.cbrt(a3);
FuzzerInjectionPoint(6);
    return a3;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
f2(C1);
FuzzerInjectionPoint(9);
class C9 {

    constructor(a11, a12) {
FuzzerInjectionPoint(11);
        this.e(a11);
FuzzerInjectionPoint(12);
        %OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(13);
    }

    e = f2;

}
FuzzerInjectionPoint(16);
new C9(2.220446049250313e-16);
FuzzerInjectionPoint(17);
const v15 = new C9(C1);
FuzzerInjectionPoint(18);
v15.e(C9);