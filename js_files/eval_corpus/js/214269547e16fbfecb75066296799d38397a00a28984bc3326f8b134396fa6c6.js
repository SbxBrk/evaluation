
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
    Array(1820).push(v4, f1, C0);
FuzzerInjectionPoint(6);
    return C0;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
f1(C0);
FuzzerInjectionPoint(9);
class C10 {

    constructor(a12, a13) {
FuzzerInjectionPoint(11);
        this.e(a12);
FuzzerInjectionPoint(12);
        %OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(13);
    }

    e = f1;

}
FuzzerInjectionPoint(16);
new C10(C0);
FuzzerInjectionPoint(17);
new C10(f1);