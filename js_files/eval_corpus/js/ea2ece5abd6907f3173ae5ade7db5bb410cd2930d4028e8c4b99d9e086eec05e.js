
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3) {
FuzzerInjectionPoint(2);
    return a2;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v4 = [1000000000000.0,1.707640977331252];
FuzzerInjectionPoint(5);
function f5(a6, a7) {
FuzzerInjectionPoint(6);
    const v9 = Array();
FuzzerInjectionPoint(7);
    const v10 = { __proto__: v9 };
FuzzerInjectionPoint(8);
    v10[Symbol.isConcatSpreadable] = f1;
FuzzerInjectionPoint(9);
    const v13 = v10.concat();
FuzzerInjectionPoint(10);
    v13[0] = 5.0;
FuzzerInjectionPoint(11);
    return v13.push(v4);
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f5(f5, f1);
FuzzerInjectionPoint(14);
f5();
FuzzerInjectionPoint(15);
f5();
FuzzerInjectionPoint(16);
%OptimizeMaglevOnNextCall(f5);
FuzzerInjectionPoint(17);
f5();
FuzzerInjectionPoint(18);