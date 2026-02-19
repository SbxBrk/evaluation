
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    function f2(a3) {
FuzzerInjectionPoint(3);
        return constructor();
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    class C6 extends f2 {

        e = Symbol;

    }
FuzzerInjectionPoint(8);
    new C6();
FuzzerInjectionPoint(9);
    return f0;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
const v8 = f0();
FuzzerInjectionPoint(12);
f0();
FuzzerInjectionPoint(13);
const v11 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(14);
function f12(a13, a14) {
FuzzerInjectionPoint(15);
    f0();
FuzzerInjectionPoint(16);
    f0();
FuzzerInjectionPoint(17);
    f0();
FuzzerInjectionPoint(18);
    %OptimizeFunctionOnNextCall(v8);
FuzzerInjectionPoint(19);
    v8();
FuzzerInjectionPoint(20);
}
FuzzerInjectionPoint(21);
v11.toString = f12;
FuzzerInjectionPoint(22);
class C19 extends Set {

    [v11] = v11;

}