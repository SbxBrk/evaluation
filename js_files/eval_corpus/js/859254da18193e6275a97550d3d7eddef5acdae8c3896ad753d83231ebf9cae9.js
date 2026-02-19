
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    function f3(a4) {
FuzzerInjectionPoint(3);
        const v6 = Math.min(a4);
FuzzerInjectionPoint(4);
        v6 | v6;
FuzzerInjectionPoint(5);
        return f3;
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    f3(f3);
FuzzerInjectionPoint(8);
    return a2;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
const v9 = f0();
FuzzerInjectionPoint(11);
class C10 {

    constructor(a12, a13) {
FuzzerInjectionPoint(13);
        const v14 = a13();
FuzzerInjectionPoint(14);
        %OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(15);
        f0(a13, v14);
FuzzerInjectionPoint(16);
    }

}
FuzzerInjectionPoint(18);
new C10(v9, f0);