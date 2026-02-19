
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    return f1;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function F3(a5, a6, a7, a8) {
FuzzerInjectionPoint(5);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(6);
    a5[Symbol.toPrimitive] = f1;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
function f11() {
FuzzerInjectionPoint(9);
    new F3(257);
FuzzerInjectionPoint(10);
    return f11;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
const v13 = f11();
FuzzerInjectionPoint(13);
f11();
FuzzerInjectionPoint(14);
const v15 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(15);
function f16(a17, a18) {
FuzzerInjectionPoint(16);
    %OptimizeFunctionOnNextCall(v13);
FuzzerInjectionPoint(17);
    v13();
FuzzerInjectionPoint(18);
    return 257;
FuzzerInjectionPoint(19);
}
FuzzerInjectionPoint(20);
v15.toString = f16;
FuzzerInjectionPoint(21);
class C20 extends Set {

    [v15] = v15;

}