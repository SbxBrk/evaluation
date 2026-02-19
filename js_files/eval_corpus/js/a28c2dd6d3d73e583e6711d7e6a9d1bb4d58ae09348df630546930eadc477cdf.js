
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    const v3 = Number();
FuzzerInjectionPoint(3);
    new Uint16Array(v3);
FuzzerInjectionPoint(4);
    v3.toExponential();
FuzzerInjectionPoint(5);
    function f7(a8, a9) {
FuzzerInjectionPoint(6);
        v3.flags;
FuzzerInjectionPoint(7);
        return a8;
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    return f0;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
f0();
FuzzerInjectionPoint(12);
f0();
FuzzerInjectionPoint(13);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(14);
f0(f0);
FuzzerInjectionPoint(15);