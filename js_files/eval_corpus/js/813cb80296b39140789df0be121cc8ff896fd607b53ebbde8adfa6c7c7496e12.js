
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3) {
FuzzerInjectionPoint(2);
    ++constructor;
FuzzerInjectionPoint(3);
    const v6 = 10 ^ constructor;
FuzzerInjectionPoint(4);
    return v6 * v6;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
const v8 = f1(constructor, f1);
FuzzerInjectionPoint(7);
class C9 {

    constructor(a11, a12) {
FuzzerInjectionPoint(9);
        const t8 = this.e;
FuzzerInjectionPoint(10);
        t8(constructor, a12, a11, this, f1);
FuzzerInjectionPoint(11);
        %OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(12);
    }

    e = f1;

}
FuzzerInjectionPoint(15);
new C9(v8, f1);
FuzzerInjectionPoint(16);
new C9();