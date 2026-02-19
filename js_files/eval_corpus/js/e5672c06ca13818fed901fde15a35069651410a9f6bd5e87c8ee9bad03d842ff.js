
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    function f3() {
FuzzerInjectionPoint(3);
        const v5 = Symbol.iterator;
FuzzerInjectionPoint(4);
        const v6 = ("n")[v5];
FuzzerInjectionPoint(5);
        try { v6(v6, v6, f3, v5, f1); } catch (e) {}
FuzzerInjectionPoint(6);
        return Symbol;
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    %OptimizeMaglevOnNextCall(f3);
FuzzerInjectionPoint(9);
    f3();
FuzzerInjectionPoint(10);
    return f1;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
const v9 = f1();
FuzzerInjectionPoint(13);
f1();
FuzzerInjectionPoint(14);
const v11 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(15);
function f12(a13, a14) {
FuzzerInjectionPoint(16);
    %OptimizeFunctionOnNextCall(v9);
FuzzerInjectionPoint(17);
    v9();
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
v11.toString = f12;
FuzzerInjectionPoint(20);
class C16 extends Set {

    [v11] = v11;

}