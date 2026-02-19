
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    const v5 = [-469902281,-4096,129,-1326,-39103];
FuzzerInjectionPoint(3);
    let v6 = 268435456;
FuzzerInjectionPoint(4);
    for (let v7 = 0; v7 < 5; v7++) {
FuzzerInjectionPoint(5);
        const v8 = v5[v7];
FuzzerInjectionPoint(6);
        const v9 = v8 * v8;
FuzzerInjectionPoint(7);
        let v10 = v9 & v9;
FuzzerInjectionPoint(8);
        const v11 = --v10;
FuzzerInjectionPoint(9);
        const t7 = 255;
FuzzerInjectionPoint(10);
        t7.length = 0;
FuzzerInjectionPoint(11);
        v6 &= v11;
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
    return f1;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
%OptimizeFunctionOnNextCall(f1(f1, f1(f1, 255, 255), f1));
FuzzerInjectionPoint(16);
f1();
FuzzerInjectionPoint(17);