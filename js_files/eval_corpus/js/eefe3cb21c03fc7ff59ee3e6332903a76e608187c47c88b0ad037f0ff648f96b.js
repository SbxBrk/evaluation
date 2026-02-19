
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    function f6(a7, a8) {
FuzzerInjectionPoint(3);
        const v9 = ("undefined").constructor;
FuzzerInjectionPoint(4);
        const v10 = v9.fromCharCode(a7);
FuzzerInjectionPoint(5);
        const v11 = v10?.split;
FuzzerInjectionPoint(6);
        v10.localeCompare(f6, v9, v9, a2);
FuzzerInjectionPoint(7);
        return v11;
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    %OptimizeMaglevOnNextCall(f6);
FuzzerInjectionPoint(10);
    f6();
FuzzerInjectionPoint(11);
    return f6;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
const v14 = f1(1000000000.0, f1, 1000000000.0);
FuzzerInjectionPoint(14);
const t13 = f1(v14, 1000000000.0, v14);
FuzzerInjectionPoint(15);
t13(1000000000.0);
FuzzerInjectionPoint(16);