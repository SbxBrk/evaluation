
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    let v4 = -4294967297;
FuzzerInjectionPoint(3);
    const v5 = v4 + v4;
FuzzerInjectionPoint(4);
    v5 + v5;
FuzzerInjectionPoint(5);
    function f7() {
FuzzerInjectionPoint(6);
        return v4--;
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    return v5;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f0();
FuzzerInjectionPoint(11);
f0();
FuzzerInjectionPoint(12);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(13);
f0();
FuzzerInjectionPoint(14);