
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3) {
FuzzerInjectionPoint(2);
    const v4 = [-865879.4747004735];
FuzzerInjectionPoint(3);
    v4[9] = "D8P";
FuzzerInjectionPoint(4);
    v4[9] ^= a2;
FuzzerInjectionPoint(5);
    return f1;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
f1.valueOf = f1;
FuzzerInjectionPoint(8);
class C5 {

    constructor(a7, a8) {
FuzzerInjectionPoint(10);
        const t9 = this.e;
FuzzerInjectionPoint(11);
        t9(f1);
FuzzerInjectionPoint(12);
        %OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(13);
        f1("D8P", a8);
FuzzerInjectionPoint(14);
    }

    e = f1;

}
FuzzerInjectionPoint(17);
new C5("D8P", C5);