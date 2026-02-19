
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    return Math.sqrt(Math);
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
f0(f0, f0);
FuzzerInjectionPoint(5);
class C6 {

    constructor(a8, a9) {
FuzzerInjectionPoint(7);
        this.e();
FuzzerInjectionPoint(8);
        %OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(9);
    }

    e = f0;

}
FuzzerInjectionPoint(12);
const v11 = new C6(f0, C6);
FuzzerInjectionPoint(13);
new C6(C6, v11);
FuzzerInjectionPoint(14);
new C6();