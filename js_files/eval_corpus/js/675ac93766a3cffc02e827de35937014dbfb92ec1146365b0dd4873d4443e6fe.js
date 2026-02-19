
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3, a4, a5) {
FuzzerInjectionPoint(2);
    try { a4(268435441, a3, 268435441); } catch (e) {}
FuzzerInjectionPoint(3);
    function f7() {
FuzzerInjectionPoint(4);
        return 268435441;
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    a5[Symbol.dispose] = f7;
FuzzerInjectionPoint(7);
    a5[Symbol.dispose];
FuzzerInjectionPoint(8);
    return f2;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
const v12 = f2(f2, f2, "flags");
FuzzerInjectionPoint(11);
f2("flags", f2, f2);
FuzzerInjectionPoint(12);
%OptimizeMaglevOnNextCall(f2);
FuzzerInjectionPoint(13);
f2("flags", f2, v12);
FuzzerInjectionPoint(14);