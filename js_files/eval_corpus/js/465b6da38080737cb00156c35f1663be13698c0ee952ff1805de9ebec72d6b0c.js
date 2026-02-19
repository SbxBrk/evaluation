
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0(a2) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f4() {
FuzzerInjectionPoint(5);
    const v5 = /\11/msgiy;
FuzzerInjectionPoint(6);
    with (v5) {
FuzzerInjectionPoint(7);
        F0[3301103479] &= -57421;
FuzzerInjectionPoint(8);
        Math.log1p(-57421);
FuzzerInjectionPoint(9);
        Math.tan(F0);
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    return v5;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f4();
FuzzerInjectionPoint(14);
f4();
FuzzerInjectionPoint(15);
%OptimizeFunctionOnNextCall(f4);
FuzzerInjectionPoint(16);
f4();
FuzzerInjectionPoint(17);