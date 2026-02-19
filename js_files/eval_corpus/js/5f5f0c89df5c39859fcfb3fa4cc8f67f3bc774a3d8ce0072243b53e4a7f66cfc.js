
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    function f5(a6, a7) {
FuzzerInjectionPoint(3);
        return a7;
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    a4[Symbol.dispose] = f5;
FuzzerInjectionPoint(6);
    a4[Symbol.dispose];
FuzzerInjectionPoint(7);
    return f1;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
const v12 = f1(f1, f1, "flags");
FuzzerInjectionPoint(10);
f1("flags", f1, f1);
FuzzerInjectionPoint(11);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(12);
f1("flags", f1, v12);
FuzzerInjectionPoint(13);