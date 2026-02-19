
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    function f5(a6, a7, a8) {
FuzzerInjectionPoint(3);
        const v9 = a6 < a6;
FuzzerInjectionPoint(4);
        const v12 = new SharedArrayBuffer(2459);
FuzzerInjectionPoint(5);
        v12.slice(4);
FuzzerInjectionPoint(6);
        v9 && v9;
FuzzerInjectionPoint(7);
        return v12;
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    f5(4);
FuzzerInjectionPoint(10);
    %OptimizeFunctionOnNextCall(f5);
FuzzerInjectionPoint(11);
    return f0;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f0(f0(), f0, f0);
FuzzerInjectionPoint(14);
f0();
FuzzerInjectionPoint(15);