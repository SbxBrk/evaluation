
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3, a4) {
FuzzerInjectionPoint(2);
    return { a: a3 };
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v6 = f2(10);
FuzzerInjectionPoint(5);
function f7(a8, a9) {
FuzzerInjectionPoint(6);
    return v6.d;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
f7(f2, 1073741824);
FuzzerInjectionPoint(9);
f2(1073741824);
FuzzerInjectionPoint(10);
f7(f2, 1073741824);
FuzzerInjectionPoint(11);
%OptimizeMaglevOnNextCall(f7);
FuzzerInjectionPoint(12);
f7();
FuzzerInjectionPoint(13);