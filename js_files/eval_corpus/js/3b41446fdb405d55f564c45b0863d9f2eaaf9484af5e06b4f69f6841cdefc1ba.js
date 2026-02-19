
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F1(a3, a4, a5, a6) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    a5 / a5;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
function f8() {
FuzzerInjectionPoint(6);
    new F1(257, F1, "p");
FuzzerInjectionPoint(7);
    return f8;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
const v11 = f8();
FuzzerInjectionPoint(10);
v11();
FuzzerInjectionPoint(11);
const v14 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(12);
function f15(a16, a17) {
FuzzerInjectionPoint(13);
    %OptimizeFunctionOnNextCall(v11);
FuzzerInjectionPoint(14);
    v11();
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
v14.toString = f15;
FuzzerInjectionPoint(17);
class C19 extends Set {

    [v14] = v14;

}