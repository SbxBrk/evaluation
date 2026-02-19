
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [1000000000000.0,1.707640977331252];
FuzzerInjectionPoint(2);
function f1(a2, a3) {
FuzzerInjectionPoint(3);
    const v5 = Array();
FuzzerInjectionPoint(4);
    const v6 = { __proto__: v5 };
FuzzerInjectionPoint(5);
    v6[Symbol.isConcatSpreadable] = v6;
FuzzerInjectionPoint(6);
    v6.concat().push(v0);
FuzzerInjectionPoint(7);
    return f1;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
f1(f1(), v0);
FuzzerInjectionPoint(10);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(11);
f1();
FuzzerInjectionPoint(12);