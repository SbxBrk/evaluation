
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = [-1000000000.0,996.9259374269357];
FuzzerInjectionPoint(2);
function f3() {
FuzzerInjectionPoint(3);
    const v5 = undefined % undefined;
FuzzerInjectionPoint(4);
    const v6 = v5 & 0.600439295283163;
FuzzerInjectionPoint(5);
    let v7 = v6 / v6;
FuzzerInjectionPoint(6);
    const v8 = v7--;
FuzzerInjectionPoint(7);
    const v9 = v5 - v5;
FuzzerInjectionPoint(8);
    const v10 = -v9;
FuzzerInjectionPoint(9);
    for (const v11 of v2) {
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    function f12(a13, a14, a15, a16) {
FuzzerInjectionPoint(12);
        return f12;
FuzzerInjectionPoint(13);
    }
FuzzerInjectionPoint(14);
    v7.caller = f12;
FuzzerInjectionPoint(15);
    const t14 = f12(v5, v6, 12, v8);
FuzzerInjectionPoint(16);
    t14(v9, v9, v10);
FuzzerInjectionPoint(17);
    return f3;
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
f3();
FuzzerInjectionPoint(20);
f3();
FuzzerInjectionPoint(21);
%OptimizeMaglevOnNextCall(f3);
FuzzerInjectionPoint(22);
f3();
FuzzerInjectionPoint(23);