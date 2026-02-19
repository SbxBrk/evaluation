
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    class C5 {

    }
FuzzerInjectionPoint(4);
    function f7(a8, a9, a10) {
FuzzerInjectionPoint(5);
        return -58277 / (a10 & a10);
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    const v13 = f7(f7, C5, Math);
FuzzerInjectionPoint(8);
    f7();
FuzzerInjectionPoint(9);
    return v13;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
f1(f1(), -58277, f1);
FuzzerInjectionPoint(12);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(13);
f1();