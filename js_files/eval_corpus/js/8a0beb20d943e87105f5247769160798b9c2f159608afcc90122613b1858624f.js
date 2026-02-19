
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    class C4 {

    }
FuzzerInjectionPoint(4);
    Math.c = Math;
FuzzerInjectionPoint(5);
    const v6 = Math.log10(Math);
FuzzerInjectionPoint(6);
    function f7(a8, a9, a10) {
FuzzerInjectionPoint(7);
        a10++;
FuzzerInjectionPoint(8);
        return a8;
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    f7(f7, C4, v6);
FuzzerInjectionPoint(11);
    return Math;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f0(f0, f0, f0);
FuzzerInjectionPoint(14);
f0();
FuzzerInjectionPoint(15);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(16);
f0();