
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    function f1() {
FuzzerInjectionPoint(3);
        return f0;
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    function f3(a4, a5, a6) {
FuzzerInjectionPoint(6);
        const v7 = typeof a5;
FuzzerInjectionPoint(7);
        v7.small(a4, f0, f0);
FuzzerInjectionPoint(8);
        Symbol[3866] &= v7 === "object";
FuzzerInjectionPoint(9);
        return f3;
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    const v11 = f3();
FuzzerInjectionPoint(12);
    v11(f1, f1);
FuzzerInjectionPoint(13);
    f3(f3, Symbol);
FuzzerInjectionPoint(14);
    f3(v11, v11);
FuzzerInjectionPoint(15);
    return f1;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
f0();
FuzzerInjectionPoint(18);
f0();
FuzzerInjectionPoint(19);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(20);
f0();
FuzzerInjectionPoint(21);