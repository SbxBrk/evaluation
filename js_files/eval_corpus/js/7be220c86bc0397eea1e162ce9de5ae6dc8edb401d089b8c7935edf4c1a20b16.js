
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    Array(a1).forEach(Array);
FuzzerInjectionPoint(3);
    return a2;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
const v6 = f0(f0, f0);
FuzzerInjectionPoint(6);
class C7 {

    constructor(a9, a10) {
FuzzerInjectionPoint(8);
        const t7 = this.e;
FuzzerInjectionPoint(9);
        t7();
FuzzerInjectionPoint(10);
        %OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(11);
    }

    e = f0;

}
FuzzerInjectionPoint(14);
new C7(C7, v6);
FuzzerInjectionPoint(15);
new C7();