
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [-1000000000.0,996.9259374269357];
FuzzerInjectionPoint(2);
function f2() {
FuzzerInjectionPoint(3);
    let v4 = undefined % undefined;
FuzzerInjectionPoint(4);
    const v5 = v4--;
FuzzerInjectionPoint(5);
    const v6 = v4 - v4;
FuzzerInjectionPoint(6);
    const v7 = -v6;
FuzzerInjectionPoint(7);
    for (const v8 of v1) {
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    function f9(a10, a11, a12, a13) {
FuzzerInjectionPoint(10);
        return f9;
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    const t11 = f9(v4, v6, 12, v5);
FuzzerInjectionPoint(13);
    t11(v7);
FuzzerInjectionPoint(14);
    return 12;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
f2();
FuzzerInjectionPoint(17);
f2();
FuzzerInjectionPoint(18);
%OptimizeMaglevOnNextCall(f2);
FuzzerInjectionPoint(19);
f2();
FuzzerInjectionPoint(20);