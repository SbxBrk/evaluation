
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    function f1() {
FuzzerInjectionPoint(3);
        const v3 = new Uint16Array();
FuzzerInjectionPoint(4);
        v3[Symbol.toStringTag];
FuzzerInjectionPoint(5);
        return f1;
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    f1();
FuzzerInjectionPoint(8);
    f1();
FuzzerInjectionPoint(9);
    return f0;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
const v9 = f0();
FuzzerInjectionPoint(12);
f0();
FuzzerInjectionPoint(13);
const v12 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(14);
function f13(a14, a15) {
FuzzerInjectionPoint(15);
    %OptimizeFunctionOnNextCall(v9);
FuzzerInjectionPoint(16);
    v9();
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
v12.toString = f13;
FuzzerInjectionPoint(19);
class C17 extends Set {

    [v12] = v12;

}