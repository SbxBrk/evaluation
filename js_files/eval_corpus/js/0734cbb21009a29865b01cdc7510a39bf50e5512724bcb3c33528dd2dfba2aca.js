
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = 10;
FuzzerInjectionPoint(2);
function f2() {
FuzzerInjectionPoint(3);
    Math.atan();
FuzzerInjectionPoint(4);
    v0--;
FuzzerInjectionPoint(5);
    Math.atan2();
FuzzerInjectionPoint(6);
    const v7 = Math.max();
FuzzerInjectionPoint(7);
    v7 >>> v7;
FuzzerInjectionPoint(8);
    Math.acosh(129);
FuzzerInjectionPoint(9);
    return f2;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
const v10 = f2();
FuzzerInjectionPoint(12);
v10();
FuzzerInjectionPoint(13);
const v13 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(14);
function f14(a15, a16) {
FuzzerInjectionPoint(15);
    %OptimizeFunctionOnNextCall(v10);
FuzzerInjectionPoint(16);
    v10();
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
v13.toString = f14;
FuzzerInjectionPoint(19);
class C18 extends Set {

    [v13] = v13;

}