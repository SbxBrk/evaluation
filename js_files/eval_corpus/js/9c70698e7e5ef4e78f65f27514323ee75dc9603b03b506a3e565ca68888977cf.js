
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    async function f4(a5, a6, a7) {
FuzzerInjectionPoint(3);
        await Set;
FuzzerInjectionPoint(4);
        return Set;
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    f4(a2, f0, Set);
FuzzerInjectionPoint(7);
    return f0;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
f0(f0, f0);
FuzzerInjectionPoint(10);
class C11 {

    constructor(a13, a14) {
FuzzerInjectionPoint(12);
        this.e();
FuzzerInjectionPoint(13);
        %OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(14);
    }

    e = f0;

}
FuzzerInjectionPoint(17);
new C11();
FuzzerInjectionPoint(18);
new C11();