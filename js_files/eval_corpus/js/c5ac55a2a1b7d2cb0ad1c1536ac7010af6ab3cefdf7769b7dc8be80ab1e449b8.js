
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    function f1(a2) {
FuzzerInjectionPoint(3);
        return a2;
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    const v5 = f1 * 23588;
FuzzerInjectionPoint(6);
    Math.cbrt();
FuzzerInjectionPoint(7);
    return v5 ** v5;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
class C8 {

    constructor(a10, a11) {
FuzzerInjectionPoint(11);
        %OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(12);
        f0();
FuzzerInjectionPoint(13);
    }

}
FuzzerInjectionPoint(15);
new C8();
FuzzerInjectionPoint(16);
new C8();