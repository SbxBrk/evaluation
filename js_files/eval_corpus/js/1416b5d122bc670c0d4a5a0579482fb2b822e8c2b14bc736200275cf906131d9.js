
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3) {
FuzzerInjectionPoint(2);
    function f5(a6) {
FuzzerInjectionPoint(3);
        for (const v7 in "function") {
FuzzerInjectionPoint(4);
            Math.asinh(v7);
FuzzerInjectionPoint(5);
        }
FuzzerInjectionPoint(6);
        return a6;
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    const v9 = f5(f5);
FuzzerInjectionPoint(9);
    new v9();
FuzzerInjectionPoint(10);
    %OptimizeFunctionOnNextCall(f5);
FuzzerInjectionPoint(11);
    return v9;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f1();
FuzzerInjectionPoint(14);
f1();
FuzzerInjectionPoint(15);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(16);
f1("function", f1);
FuzzerInjectionPoint(17);