
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    new f1();
FuzzerInjectionPoint(3);
    return Float64Array;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
Float64Array.toString = f1;
FuzzerInjectionPoint(6);
function f3(a4, a5, a6) {
FuzzerInjectionPoint(7);
    const v7 = Float64Array.toString;
FuzzerInjectionPoint(8);
    try { new v7(); } catch (e) {}
FuzzerInjectionPoint(9);
    return a4;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
f3(f1, Float64Array, f3);
FuzzerInjectionPoint(12);
f3(f3, Float64Array, f1);
FuzzerInjectionPoint(13);
%OptimizeMaglevOnNextCall(f3);
FuzzerInjectionPoint(14);
f3();
FuzzerInjectionPoint(15);