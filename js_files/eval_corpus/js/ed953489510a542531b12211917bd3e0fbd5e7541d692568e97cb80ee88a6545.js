
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [-1000000000.0,996.9259374269357];
FuzzerInjectionPoint(2);
function f2() {
FuzzerInjectionPoint(3);
    let v4 = undefined % undefined;
FuzzerInjectionPoint(4);
    const v5 = v4 + v4;
FuzzerInjectionPoint(5);
    const v6 = v5 / v5;
FuzzerInjectionPoint(6);
    const v7 = v4--;
FuzzerInjectionPoint(7);
    const v8 = v4 - v4;
FuzzerInjectionPoint(8);
    const v9 = -v8;
FuzzerInjectionPoint(9);
    for (const v10 of v1) {
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    function f11(a12, a13, a14, a15) {
FuzzerInjectionPoint(12);
        return f11;
FuzzerInjectionPoint(13);
    }
FuzzerInjectionPoint(14);
    f11.caller = f11;
FuzzerInjectionPoint(15);
    const v16 = v6.length;
FuzzerInjectionPoint(16);
    const t14 = f11(v4, v5, 12, v7);
FuzzerInjectionPoint(17);
    t14(v8, v8, v9);
FuzzerInjectionPoint(18);
    return v16;
FuzzerInjectionPoint(19);
}
FuzzerInjectionPoint(20);
f2();
FuzzerInjectionPoint(21);
f2();
FuzzerInjectionPoint(22);
%OptimizeMaglevOnNextCall(f2);
FuzzerInjectionPoint(23);
f2();
FuzzerInjectionPoint(24);