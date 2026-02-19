
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2() {
FuzzerInjectionPoint(2);
    -Math.exp(-65535);
FuzzerInjectionPoint(3);
    const v6 = Math.atan2(129);
FuzzerInjectionPoint(4);
    v6 | v6;
FuzzerInjectionPoint(5);
    return f2;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
f2();
FuzzerInjectionPoint(8);
const v9 = f2();
FuzzerInjectionPoint(9);
const v11 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(10);
function f12(a13, a14) {
FuzzerInjectionPoint(11);
    %OptimizeFunctionOnNextCall(v9);
FuzzerInjectionPoint(12);
    v9();
FuzzerInjectionPoint(13);
    return a13;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
v11.toString = f12;
FuzzerInjectionPoint(16);
class C16 extends Set {

    [v11] = v11;

}