
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f3(a4, a5, a6, a7) {
FuzzerInjectionPoint(2);
    a7--;
FuzzerInjectionPoint(3);
    return { h: a7 };
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
const v10 = f3(3.0, 3.0, NaN, 3.0);
FuzzerInjectionPoint(6);
function f11() {
FuzzerInjectionPoint(7);
    v10.e = {};
FuzzerInjectionPoint(8);
    return f3;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
const v13 = f11();
FuzzerInjectionPoint(11);
const v14 = f11();
FuzzerInjectionPoint(12);
v14(f3, v13, f3, v14);
FuzzerInjectionPoint(13);
%OptimizeMaglevOnNextCall(f11);
FuzzerInjectionPoint(14);
f11();
FuzzerInjectionPoint(15);