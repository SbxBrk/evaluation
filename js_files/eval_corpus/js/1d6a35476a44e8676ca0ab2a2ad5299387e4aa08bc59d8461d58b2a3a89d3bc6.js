
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    function f2() {
FuzzerInjectionPoint(3);
        return f2;
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    const v4 = arguments.length;
FuzzerInjectionPoint(6);
    function f5(a6, a7, a8, a9) {
FuzzerInjectionPoint(7);
        a8.bind;
FuzzerInjectionPoint(8);
        return v4;
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    return f5(a1, v4, f2);
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f0(f0());
FuzzerInjectionPoint(13);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(14);
f0();
FuzzerInjectionPoint(15);