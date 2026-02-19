
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    function f2(a3) {
FuzzerInjectionPoint(3);
        return f0;
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    Uint16Array.toString = f2;
FuzzerInjectionPoint(6);
    return Uint16Array;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
class C4 {

    constructor(a6, a7) {
FuzzerInjectionPoint(10);
        %OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(11);
        f0();
FuzzerInjectionPoint(12);
    }

}
FuzzerInjectionPoint(14);
new C4();
FuzzerInjectionPoint(15);
new C4();