
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    function f2(a3, a4, a5) {
FuzzerInjectionPoint(3);
        for (const v6 in a4) {
FuzzerInjectionPoint(4);
            Int32Array[v6];
FuzzerInjectionPoint(5);
        }
FuzzerInjectionPoint(6);
        return a5;
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    f2(Int32Array, f2);
FuzzerInjectionPoint(9);
    f2();
FuzzerInjectionPoint(10);
    %OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(11);
    f2(f2, f0, f0);
FuzzerInjectionPoint(12);
    eval();
FuzzerInjectionPoint(13);
    return eval;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
f0();
FuzzerInjectionPoint(16);