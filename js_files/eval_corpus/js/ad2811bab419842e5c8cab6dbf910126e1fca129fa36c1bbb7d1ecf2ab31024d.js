
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    class C4 {

    }
FuzzerInjectionPoint(4);
    const v6 = Math.max(a2, a2);
FuzzerInjectionPoint(5);
    function f7(a8, a9, a10) {
FuzzerInjectionPoint(6);
        a8(v6);
FuzzerInjectionPoint(7);
        return a10;
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    return a1;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
f0(f0, f0, f0);
FuzzerInjectionPoint(12);
f0();
FuzzerInjectionPoint(13);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(14);
f0(f0, f0, f0);