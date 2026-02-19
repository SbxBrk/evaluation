
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    return f0;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f1() {
FuzzerInjectionPoint(5);
    function f2(a3, a4, a5, a6) {
FuzzerInjectionPoint(6);
        return a4;
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    const v7 = f2();
FuzzerInjectionPoint(9);
    const v9 = Math.exp(v7);
FuzzerInjectionPoint(10);
    try { f0(Math, f2, ...v9, v9); } catch (e) {}
FuzzerInjectionPoint(11);
    return v7;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f1();
FuzzerInjectionPoint(14);
f1();
FuzzerInjectionPoint(15);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(16);
f1();
FuzzerInjectionPoint(17);