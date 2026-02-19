
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    function* f1(a2, a3) {
FuzzerInjectionPoint(3);
        a2 & a3;
FuzzerInjectionPoint(4);
        return f1;
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    f1();
FuzzerInjectionPoint(7);
    return f0;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
const v6 = f0();
FuzzerInjectionPoint(10);
f0();
FuzzerInjectionPoint(11);
const v9 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(12);
function f10(a11, a12) {
FuzzerInjectionPoint(13);
    %OptimizeFunctionOnNextCall(v6);
FuzzerInjectionPoint(14);
    v6();
FuzzerInjectionPoint(15);
    return a12;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
v9.toString = f10;
FuzzerInjectionPoint(18);
class C14 extends Set {

    [v9] = v9;

}