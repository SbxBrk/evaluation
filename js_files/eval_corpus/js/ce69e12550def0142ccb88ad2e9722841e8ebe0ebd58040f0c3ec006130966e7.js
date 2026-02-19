
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    class C4 {

    }
FuzzerInjectionPoint(4);
    const v6 = Math.log10(Math);
FuzzerInjectionPoint(5);
    function f7(a8, a9, a10) {
FuzzerInjectionPoint(6);
        const t5 = Number.isNaN(a10);
FuzzerInjectionPoint(7);
        t5.name = a9;
FuzzerInjectionPoint(8);
        return f7;
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    f7(f7, C4, v6);
FuzzerInjectionPoint(11);
    return f7;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f0();
FuzzerInjectionPoint(14);
f0();
FuzzerInjectionPoint(15);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(16);
f0();