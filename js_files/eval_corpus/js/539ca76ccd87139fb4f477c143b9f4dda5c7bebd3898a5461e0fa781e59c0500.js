
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    return f0;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f1() {
FuzzerInjectionPoint(5);
    function f2() {
FuzzerInjectionPoint(6);
        f0.call(-4294967295);
FuzzerInjectionPoint(7);
        return f2;
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    f2();
FuzzerInjectionPoint(10);
    f2();
FuzzerInjectionPoint(11);
    return f1;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
const v7 = f1();
FuzzerInjectionPoint(14);
f1();
FuzzerInjectionPoint(15);
const v10 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(16);
function f11(a12, a13) {
FuzzerInjectionPoint(17);
    %OptimizeFunctionOnNextCall(v7);
FuzzerInjectionPoint(18);
    v7();
FuzzerInjectionPoint(19);
    return a13;
FuzzerInjectionPoint(20);
}
FuzzerInjectionPoint(21);
v10.toString = f11;
FuzzerInjectionPoint(22);
class C15 extends Set {

    [v10] = v10;

}