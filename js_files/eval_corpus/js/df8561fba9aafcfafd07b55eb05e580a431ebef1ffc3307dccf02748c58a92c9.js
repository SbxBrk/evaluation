
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    let v1 = -0.0;
FuzzerInjectionPoint(3);
    v1--;
FuzzerInjectionPoint(4);
    const v3 = !v1;
FuzzerInjectionPoint(5);
    const v4 = v3 || v3;
FuzzerInjectionPoint(6);
    const v7 = 0.060497403807598715 ?? -0.0;
FuzzerInjectionPoint(7);
    const v8 = v7 >>> v7;
FuzzerInjectionPoint(8);
    v8 / v8;
FuzzerInjectionPoint(9);
    const v10 = [11,-46062,11,8402];
FuzzerInjectionPoint(10);
    for (let v11 = 0; v11 < 5; v11++) {
FuzzerInjectionPoint(11);
        v11++;
FuzzerInjectionPoint(12);
        v10[v11];
FuzzerInjectionPoint(13);
    }
FuzzerInjectionPoint(14);
    return v4;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
function f14(a15, a16) {
FuzzerInjectionPoint(17);
    const v17 = { get: f0 };
FuzzerInjectionPoint(18);
    const v18 = v17.get;
FuzzerInjectionPoint(19);
    v18(v18, a15, a15);
FuzzerInjectionPoint(20);
    return v17;
FuzzerInjectionPoint(21);
}
FuzzerInjectionPoint(22);
const v20 = f14();
FuzzerInjectionPoint(23);
f14(v20, v20);
FuzzerInjectionPoint(24);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(25);
f0();
FuzzerInjectionPoint(26);