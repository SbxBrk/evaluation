
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2() {
FuzzerInjectionPoint(2);
    if (null !== -1e-15) {
FuzzerInjectionPoint(3);
    }
FuzzerInjectionPoint(4);
    return f2;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
const v5 = f2();
FuzzerInjectionPoint(7);
f2();
FuzzerInjectionPoint(8);
const v7 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(9);
function f8(a9, a10) {
FuzzerInjectionPoint(10);
    %OptimizeFunctionOnNextCall(v5);
FuzzerInjectionPoint(11);
    v5();
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
v7.toString = f8;
FuzzerInjectionPoint(14);
class C12 extends Set {

    [v7] = v7;

}