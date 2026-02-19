
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    function f4(a5, a6, a7) {
FuzzerInjectionPoint(3);
        eval();
FuzzerInjectionPoint(4);
        let v10 = -4294967296;
FuzzerInjectionPoint(5);
        v10--;
FuzzerInjectionPoint(6);
        (`source`).startsWith(v10);
FuzzerInjectionPoint(7);
        return f4;
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    %OptimizeFunctionOnNextCall(f4(f0, f0, a3));
FuzzerInjectionPoint(10);
    return f0;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f0(f0, f0, f0);
FuzzerInjectionPoint(13);
f0();
FuzzerInjectionPoint(14);
f0();
FuzzerInjectionPoint(15);