
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    function f4(a5, a6) {
FuzzerInjectionPoint(3);
        const v7 = f4.name;
FuzzerInjectionPoint(4);
        v7.localeCompare();
FuzzerInjectionPoint(5);
        return v7;
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    f4(a1, f4);
FuzzerInjectionPoint(8);
    return f0;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
const v10 = f0(f0, f0, f0);
FuzzerInjectionPoint(11);
f0();
FuzzerInjectionPoint(12);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(13);
f0(v10, v10, v10);
FuzzerInjectionPoint(14);