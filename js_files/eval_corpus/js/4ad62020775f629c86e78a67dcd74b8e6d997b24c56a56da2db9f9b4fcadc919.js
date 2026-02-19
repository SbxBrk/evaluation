
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    "p" == "p";
FuzzerInjectionPoint(3);
    return f0;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
const v3 = f0();
FuzzerInjectionPoint(6);
f0();
FuzzerInjectionPoint(7);
const v6 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(8);
function f7(a8, a9) {
FuzzerInjectionPoint(9);
    %OptimizeFunctionOnNextCall(v3);
FuzzerInjectionPoint(10);
    v3();
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
v6.toString = f7;
FuzzerInjectionPoint(13);
class C11 extends Set {

    [v6] = v6;

}