
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    return f0;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v1 = f0();
FuzzerInjectionPoint(5);
f0();
FuzzerInjectionPoint(6);
const v4 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(7);
function f5(a6, a7) {
FuzzerInjectionPoint(8);
    %OptimizeFunctionOnNextCall(v1);
FuzzerInjectionPoint(9);
    v1();
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
v4.toString = f5;
FuzzerInjectionPoint(12);
class C9 extends Set {

    [v4] = v4;

}