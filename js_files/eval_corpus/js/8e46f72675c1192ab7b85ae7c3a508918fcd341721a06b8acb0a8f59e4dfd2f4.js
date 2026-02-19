
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F2(a4, a5, a6, a7) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    a5.prototype = a5;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
function f8() {
FuzzerInjectionPoint(6);
    new F2(9, F2);
FuzzerInjectionPoint(7);
    return f8;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
const v10 = f8();
FuzzerInjectionPoint(10);
v10();
FuzzerInjectionPoint(11);
const v12 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(12);
function f13(a14, a15) {
FuzzerInjectionPoint(13);
    %OptimizeFunctionOnNextCall(v10);
FuzzerInjectionPoint(14);
    v10();
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
v12.toString = f13;
FuzzerInjectionPoint(17);
class C17 extends Set {

    [v12] = v12;

}