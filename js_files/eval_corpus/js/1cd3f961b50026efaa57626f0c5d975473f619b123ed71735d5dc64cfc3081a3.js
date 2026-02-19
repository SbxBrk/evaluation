
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-3.98515930279345];
FuzzerInjectionPoint(2);
function f1(a2, a3) {
FuzzerInjectionPoint(3);
    return { __proto__: v0 };
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
let v5 = f1();
FuzzerInjectionPoint(6);
function f6(a7) {
FuzzerInjectionPoint(7);
    v5 -= v5;
FuzzerInjectionPoint(8);
    return f1;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f6(v0);
FuzzerInjectionPoint(11);
f6();
FuzzerInjectionPoint(12);
%OptimizeFunctionOnNextCall(f6);
FuzzerInjectionPoint(13);
f6(f1);
FuzzerInjectionPoint(14);