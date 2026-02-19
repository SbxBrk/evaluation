
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
function f1(a2, a3) {
FuzzerInjectionPoint(4);
    let v4;
FuzzerInjectionPoint(5);
    try { v4 = a2.isPrototypeOf(a2); } catch (e) {}
FuzzerInjectionPoint(6);
    v4[/./mudsgy];
FuzzerInjectionPoint(7);
    return {};
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
const v8 = f1(C0);
FuzzerInjectionPoint(10);
class C9 {

    constructor(a11, a12) {
FuzzerInjectionPoint(12);
        this.e(a11);
FuzzerInjectionPoint(13);
        %OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(14);
    }

    e = f1;

}
FuzzerInjectionPoint(17);
new C9(v8);
FuzzerInjectionPoint(18);
new C9(C0);