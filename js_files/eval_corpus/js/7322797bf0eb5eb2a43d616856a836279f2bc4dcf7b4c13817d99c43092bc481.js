
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    function f1(a2, a3, a4, a5) {
FuzzerInjectionPoint(3);
        return a2 != a2;
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    f1(f1());
FuzzerInjectionPoint(6);
    return f0;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
const v9 = f0();
FuzzerInjectionPoint(9);
f0();
FuzzerInjectionPoint(10);
const v12 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(11);
function f13(a14, a15) {
FuzzerInjectionPoint(12);
    %OptimizeFunctionOnNextCall(v9);
FuzzerInjectionPoint(13);
    v9();
FuzzerInjectionPoint(14);
    return a15;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
v12.toString = f13;
FuzzerInjectionPoint(17);
class C17 extends Set {

    [v12] = v12;

}