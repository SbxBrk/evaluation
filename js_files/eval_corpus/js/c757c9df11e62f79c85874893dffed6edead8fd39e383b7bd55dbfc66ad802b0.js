
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    function f4(a5, a6, a7) {
FuzzerInjectionPoint(3);
        const v9 = typeof undefined;
FuzzerInjectionPoint(4);
        ("string").isWellFormed();
FuzzerInjectionPoint(5);
        v9 === "string";
FuzzerInjectionPoint(6);
        return v9;
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    f4(f0, a2, f0);
FuzzerInjectionPoint(9);
    f4(f0, f0, a1);
FuzzerInjectionPoint(10);
    return f0;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
const v15 = f0(f0, f0, f0);
FuzzerInjectionPoint(13);
const v16 = f0(v15, v15, v15);
FuzzerInjectionPoint(14);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(15);
f0(f0, v16, v15);
FuzzerInjectionPoint(16);