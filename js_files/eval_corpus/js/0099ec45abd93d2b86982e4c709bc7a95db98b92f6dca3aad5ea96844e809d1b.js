
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = 2 << 2;
FuzzerInjectionPoint(2);
function f2(a3, a4) {
FuzzerInjectionPoint(3);
    const v6 = v1 + 624027491;
FuzzerInjectionPoint(4);
    v6 + v6;
FuzzerInjectionPoint(5);
    return 2;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
f2(v1, 2);
FuzzerInjectionPoint(8);
class C9 {

    constructor(a11, a12) {
FuzzerInjectionPoint(10);
        this.e(2, C9, a11);
FuzzerInjectionPoint(11);
        %OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(12);
    }

    e = f2;

}
FuzzerInjectionPoint(15);
new C9();
FuzzerInjectionPoint(16);
new C9();