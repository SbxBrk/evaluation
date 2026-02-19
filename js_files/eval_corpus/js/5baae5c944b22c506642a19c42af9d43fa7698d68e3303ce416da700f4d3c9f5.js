
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    [2.0,-1000000000000.0,NaN,-3.5201977056651312,-2.220446049250313e-16,-2.0,0.6931550841903995,1.7976931348623157e+308];
FuzzerInjectionPoint(3);
    return f0;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
const v2 = f0();
FuzzerInjectionPoint(6);
f0();
FuzzerInjectionPoint(7);
const v5 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(8);
function f6(a7, a8) {
FuzzerInjectionPoint(9);
    %OptimizeFunctionOnNextCall(v2);
FuzzerInjectionPoint(10);
    v2();
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
v5.toString = f6;
FuzzerInjectionPoint(13);
class C10 extends Set {

    [v5] = v5;

}