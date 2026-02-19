
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
}
FuzzerInjectionPoint(3);
f0();
FuzzerInjectionPoint(4);
const t2 = "async";
FuzzerInjectionPoint(5);
t2[2] = "async";
FuzzerInjectionPoint(6);
gc({ execution: "async", type: "minor" });
FuzzerInjectionPoint(7);
const v8 = new BigInt64Array();
FuzzerInjectionPoint(8);
function f10(a11, a12, a13) {
FuzzerInjectionPoint(9);
    a11 ?? a11;
FuzzerInjectionPoint(10);
    ({ [4]: a13, __proto__: v8 })[4];
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f10();
FuzzerInjectionPoint(13);
%PrepareFunctionForOptimization(f10);
FuzzerInjectionPoint(14);
%OptimizeFunctionOnNextCall(f10);
FuzzerInjectionPoint(15);
f10();
FuzzerInjectionPoint(16);