
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    const v4 = ~105;
FuzzerInjectionPoint(3);
    const v7 = ("undefined").constructor.fromCharCode(v4);
FuzzerInjectionPoint(4);
    (v7 + 513052816).fontsize();
FuzzerInjectionPoint(5);
    return v7;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
const v11 = f0();
FuzzerInjectionPoint(8);
class C12 {

    constructor(a14, a15) {
FuzzerInjectionPoint(10);
        this.e();
FuzzerInjectionPoint(11);
        %OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(12);
    }

    e = f0;

}
FuzzerInjectionPoint(15);
const v17 = new C12(f0, v11);
FuzzerInjectionPoint(16);
new C12(v17, v17);