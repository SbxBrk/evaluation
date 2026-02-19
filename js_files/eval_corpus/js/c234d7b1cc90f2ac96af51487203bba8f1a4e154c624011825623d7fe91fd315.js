
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = Number.parseInt();
FuzzerInjectionPoint(2);
function f2() {
FuzzerInjectionPoint(3);
    return v1;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
function f3() {
FuzzerInjectionPoint(6);
    const v4 = {};
FuzzerInjectionPoint(7);
    v4.constructor = f2;
FuzzerInjectionPoint(8);
    const t7 = v4.constructor;
FuzzerInjectionPoint(9);
    new t7();
FuzzerInjectionPoint(10);
    return f3;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
const v7 = f3();
FuzzerInjectionPoint(13);
f3();
FuzzerInjectionPoint(14);
const v10 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(15);
function f11(a12, a13) {
FuzzerInjectionPoint(16);
    %OptimizeFunctionOnNextCall(v7);
FuzzerInjectionPoint(17);
    v7();
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
v10.toString = f11;
FuzzerInjectionPoint(20);
class C15 extends Set {

    [v10] = v10;

}