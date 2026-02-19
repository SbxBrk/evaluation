
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new constructor();
FuzzerInjectionPoint(2);
function f2() {
FuzzerInjectionPoint(3);
    const v3 = {};
FuzzerInjectionPoint(4);
    v3.dotAll = v1;
FuzzerInjectionPoint(5);
    v3.dotAll;
FuzzerInjectionPoint(6);
    return f2;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
const v5 = f2();
FuzzerInjectionPoint(9);
f2();
FuzzerInjectionPoint(10);
const v7 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(11);
function f8(a9, a10) {
FuzzerInjectionPoint(12);
    %OptimizeFunctionOnNextCall(v5);
FuzzerInjectionPoint(13);
    v5();
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
v7.toString = f8;
FuzzerInjectionPoint(16);
class C12 extends constructor {

    [v7] = v7;

}