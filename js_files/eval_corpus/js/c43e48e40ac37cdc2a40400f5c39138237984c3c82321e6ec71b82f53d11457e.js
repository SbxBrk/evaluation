
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2() {
FuzzerInjectionPoint(2);
    ("p").indexOf(Set, 168);
FuzzerInjectionPoint(3);
    return f2;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
const v5 = f2();
FuzzerInjectionPoint(6);
f2();
FuzzerInjectionPoint(7);
const v7 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(8);
function f8(a9, a10) {
FuzzerInjectionPoint(9);
    %OptimizeFunctionOnNextCall(v5);
FuzzerInjectionPoint(10);
    v5();
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
v7.toString = f8;
FuzzerInjectionPoint(13);
class C12 extends Set {

    [v7] = v7;

}