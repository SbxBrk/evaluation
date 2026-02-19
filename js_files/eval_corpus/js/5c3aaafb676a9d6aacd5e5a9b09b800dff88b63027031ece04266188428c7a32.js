
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = {};
FuzzerInjectionPoint(2);
function F2() {
FuzzerInjectionPoint(3);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
function f4() {
FuzzerInjectionPoint(6);
    return f4;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
function f5(a6, a7, a8) {
FuzzerInjectionPoint(9);
    const v9 = a7.constructor;
FuzzerInjectionPoint(10);
    v9.h = v9;
FuzzerInjectionPoint(11);
    const t10 = a8 ?? a7;
FuzzerInjectionPoint(12);
    new t10(-9.987348394434265e+307, v1, F2);
FuzzerInjectionPoint(13);
    return a7;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
f5(F2, F2, f5);
FuzzerInjectionPoint(16);
%OptimizeFunctionOnNextCall(f5);
FuzzerInjectionPoint(17);
f5(f4, f4);
FuzzerInjectionPoint(18);