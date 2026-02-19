
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    let v4 = 3;
FuzzerInjectionPoint(3);
    v4--;
FuzzerInjectionPoint(4);
    function f6(a7, a8, a9) {
FuzzerInjectionPoint(5);
        const v12 = new Array(v4, 103);
FuzzerInjectionPoint(6);
        v12[103] = -0.0;
FuzzerInjectionPoint(7);
        return a9;
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    f6();
FuzzerInjectionPoint(10);
    return f6;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f0(f0, f0, f0);
FuzzerInjectionPoint(13);
f0();
FuzzerInjectionPoint(14);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(15);
f0();
FuzzerInjectionPoint(16);