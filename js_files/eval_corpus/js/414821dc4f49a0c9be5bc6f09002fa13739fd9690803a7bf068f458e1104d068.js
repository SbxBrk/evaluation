
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    function f6(a7, a8) {
FuzzerInjectionPoint(3);
        let v9 = arguments;
FuzzerInjectionPoint(4);
        ({"b":v9,"callee":v9,"length":v9,...v9} = v9);
FuzzerInjectionPoint(5);
        return f0;
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    f6(9007199254740990, -1, -1, f6);
FuzzerInjectionPoint(8);
    return a3;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f0(f0, f0(), f0);
FuzzerInjectionPoint(11);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(12);
f0();
FuzzerInjectionPoint(13);