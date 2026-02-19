
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    function f1() {
FuzzerInjectionPoint(3);
        return f1;
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    const v2 = f1();
FuzzerInjectionPoint(6);
    v2.constructor = v2;
FuzzerInjectionPoint(7);
    return f0;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
const v3 = f0();
FuzzerInjectionPoint(10);
f0();
FuzzerInjectionPoint(11);
const v6 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(12);
function f7(a8, a9) {
FuzzerInjectionPoint(13);
    %OptimizeFunctionOnNextCall(v3);
FuzzerInjectionPoint(14);
    v3();
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
v6.toString = f7;
FuzzerInjectionPoint(17);
class C11 extends Set {

    [v6] = v6;

}