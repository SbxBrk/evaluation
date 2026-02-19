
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
    return f1;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
function f2() {
FuzzerInjectionPoint(8);
    const v7 = {

        p(a4, a5) {
FuzzerInjectionPoint(10);
            f0 + a5;
FuzzerInjectionPoint(11);
            return this;
FuzzerInjectionPoint(12);
        },

    };
FuzzerInjectionPoint(14);
    v7["p"]("p", "p");
FuzzerInjectionPoint(15);
    return f2;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
const v10 = f2();
FuzzerInjectionPoint(18);
const v11 = f2();
FuzzerInjectionPoint(19);
const v12 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(20);
function f13(a14, a15) {
FuzzerInjectionPoint(21);
    %OptimizeFunctionOnNextCall(v10);
FuzzerInjectionPoint(22);
    v11();
FuzzerInjectionPoint(23);
}
FuzzerInjectionPoint(24);
v12.toString = f13;
FuzzerInjectionPoint(25);
class C17 extends f1 {

    [v12] = v12;

}