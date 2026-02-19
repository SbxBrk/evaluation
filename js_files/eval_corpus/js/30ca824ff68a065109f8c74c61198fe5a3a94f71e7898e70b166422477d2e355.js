
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    return a1;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f3(a4, a5, a6) {
FuzzerInjectionPoint(5);
    function f7() {
FuzzerInjectionPoint(6);
        return f3;
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    const v8 = f7();
FuzzerInjectionPoint(9);
    const v9 = v8 ?? v8;
FuzzerInjectionPoint(10);
    const t9 = f0 ?? v9;
FuzzerInjectionPoint(11);
    t9(f0, f7, f3, a4);
FuzzerInjectionPoint(12);
    return v9;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
const v12 = f3();
FuzzerInjectionPoint(15);
const v13 = f3(f3, v12, v12);
FuzzerInjectionPoint(16);
%OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(17);
f3(v13, f0, f0);
FuzzerInjectionPoint(18);