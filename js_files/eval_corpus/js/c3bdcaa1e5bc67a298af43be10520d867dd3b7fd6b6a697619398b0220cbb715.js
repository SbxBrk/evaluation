
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    a1.h = a1;
FuzzerInjectionPoint(3);
    return a1;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
function f2(a3, a4, a5, a6) {
FuzzerInjectionPoint(6);
    return f2;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
f2.toString = f0;
FuzzerInjectionPoint(9);
function f7(a8) {
FuzzerInjectionPoint(10);
    return a8;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
const v9 = f7.constructor;
FuzzerInjectionPoint(13);
try { v9(f2); } catch (e) {}
FuzzerInjectionPoint(14);