
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    Math.log(Math);
FuzzerInjectionPoint(3);
    return Math;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
const v5 = f0(f0, f0);
FuzzerInjectionPoint(6);
class C6 {

    constructor(a8, a9) {
FuzzerInjectionPoint(8);
        const t7 = this.e;
FuzzerInjectionPoint(9);
        t7(f0, C6, C6, f0, a9);
FuzzerInjectionPoint(10);
        %OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(11);
    }

    e = f0;

}
FuzzerInjectionPoint(14);
new C6(v5, f0);
FuzzerInjectionPoint(15);
new C6(f0, C6);
FuzzerInjectionPoint(16);
new C6();