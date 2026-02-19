
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    const v3 = Math.atan2(129, 129);
FuzzerInjectionPoint(3);
    const v4 = {};
FuzzerInjectionPoint(4);
    ~v3;
FuzzerInjectionPoint(5);
    return f1;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
f1();
FuzzerInjectionPoint(8);
const v7 = f1();
FuzzerInjectionPoint(9);
const v9 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(10);
function f10(a11, a12) {
FuzzerInjectionPoint(11);
    %OptimizeFunctionOnNextCall(v7);
FuzzerInjectionPoint(12);
    v7();
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
v9.toString = f10;
FuzzerInjectionPoint(15);
class C14 extends Set {

    [v9] = v9;

}