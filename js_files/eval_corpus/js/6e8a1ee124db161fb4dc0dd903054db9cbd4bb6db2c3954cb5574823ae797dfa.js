
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    function f2(a3, a4, a5) {
FuzzerInjectionPoint(3);
        const v9 = [];
FuzzerInjectionPoint(4);
        return Reflect.apply(Math.round, "o", v9);
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    f2();
FuzzerInjectionPoint(7);
    const v13 = f2();
FuzzerInjectionPoint(8);
    return f2(f0, v13, v13);
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f0(f0(f0));
FuzzerInjectionPoint(11);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(12);
f0();
FuzzerInjectionPoint(13);