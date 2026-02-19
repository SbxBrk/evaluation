
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [-1000000000.0,996.9259374269357];
FuzzerInjectionPoint(2);
v1[1] = v1;
FuzzerInjectionPoint(3);
function f2() {
FuzzerInjectionPoint(4);
    let v4 = undefined % undefined;
FuzzerInjectionPoint(5);
    const v5 = v4 + v4;
FuzzerInjectionPoint(6);
    const v6 = v5 / v5;
FuzzerInjectionPoint(7);
    const v7 = v4--;
FuzzerInjectionPoint(8);
    const v8 = v4 - v4;
FuzzerInjectionPoint(9);
    const v9 = -v8;
FuzzerInjectionPoint(10);
    for (const v10 of v1) {
FuzzerInjectionPoint(11);
        v10 - v10;
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
    function f12(a13, a14, a15, a16) {
FuzzerInjectionPoint(14);
        return f12;
FuzzerInjectionPoint(15);
    }
FuzzerInjectionPoint(16);
    v6.length;
FuzzerInjectionPoint(17);
    const t15 = f12(v4, v5, 12, v7);
FuzzerInjectionPoint(18);
    t15(v8, v8, v9);
FuzzerInjectionPoint(19);
    return v4;
FuzzerInjectionPoint(20);
}
FuzzerInjectionPoint(21);
f2();
FuzzerInjectionPoint(22);
f2();
FuzzerInjectionPoint(23);
%OptimizeMaglevOnNextCall(f2);
FuzzerInjectionPoint(24);
f2();
FuzzerInjectionPoint(25);