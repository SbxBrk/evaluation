
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    return f0;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f1() {
FuzzerInjectionPoint(5);
    return f0--;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
f1();
FuzzerInjectionPoint(8);
f1();
FuzzerInjectionPoint(9);
function f5(a6, a7, a8, a9) {
FuzzerInjectionPoint(10);
    function f10(a11, a12, a13) {
FuzzerInjectionPoint(11);
        return ({}).constructor.freeze(a13);
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
    const v18 = constructor();
FuzzerInjectionPoint(14);
    return f10(v18, f10, v18);
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
f5.call();
FuzzerInjectionPoint(17);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(18);
f1();
FuzzerInjectionPoint(19);