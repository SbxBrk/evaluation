
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Set();
FuzzerInjectionPoint(2);
function f2() {
FuzzerInjectionPoint(3);
    v1.entries().next();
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
    return a9;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
v7.toString = f8;
FuzzerInjectionPoint(15);
class C12 extends Set {

    [v7] = v7;

}