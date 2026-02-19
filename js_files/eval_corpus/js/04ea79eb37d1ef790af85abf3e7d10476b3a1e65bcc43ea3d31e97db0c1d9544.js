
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
    const v6 = Array();
FuzzerInjectionPoint(6);
    v6.push(v4);
FuzzerInjectionPoint(7);
    v6.push(v4);
FuzzerInjectionPoint(8);
    return a3;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
const v9 = f1(C0);
FuzzerInjectionPoint(11);
class C10 {

    constructor(a12, a13) {
FuzzerInjectionPoint(13);
        this.e(this);
FuzzerInjectionPoint(14);
        %OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(15);
    }

    e = f1;

}
FuzzerInjectionPoint(18);
new C10(v9, C10);
FuzzerInjectionPoint(19);
new C10();