
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    Math.expm1(Math);
FuzzerInjectionPoint(3);
    const v4 = Math.atan2(129);
FuzzerInjectionPoint(4);
    v4 !== v4;
FuzzerInjectionPoint(5);
    const v6 = Math.acosh(129);
FuzzerInjectionPoint(6);
    v6 - v6;
FuzzerInjectionPoint(7);
    return f1;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
const v8 = f1();
FuzzerInjectionPoint(10);
f1();
FuzzerInjectionPoint(11);
const v11 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(12);
function f12(a13, a14) {
FuzzerInjectionPoint(13);
    %OptimizeFunctionOnNextCall(v8);
FuzzerInjectionPoint(14);
    v8();
FuzzerInjectionPoint(15);
    return a13;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
v11.toString = f12;
FuzzerInjectionPoint(18);
class C16 extends Set {

    [v11] = v11;

}