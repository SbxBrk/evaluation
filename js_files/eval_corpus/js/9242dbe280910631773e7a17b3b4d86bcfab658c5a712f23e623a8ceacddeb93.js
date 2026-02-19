
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    const v6 = {

        p(a3, a4) {
FuzzerInjectionPoint(4);
            a4 / a4;
FuzzerInjectionPoint(5);
            return a3;
FuzzerInjectionPoint(6);
        },

    };
FuzzerInjectionPoint(8);
    v6["p"]("p", "p").charAt("p");
FuzzerInjectionPoint(9);
    return f1;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
f1();
FuzzerInjectionPoint(12);
const v11 = f1();
FuzzerInjectionPoint(13);
const v12 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(14);
function f13(a14, a15) {
FuzzerInjectionPoint(15);
    %OptimizeFunctionOnNextCall(v11);
FuzzerInjectionPoint(16);
    v11();
FuzzerInjectionPoint(17);
    return a15;
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
v12.toString = f13;
FuzzerInjectionPoint(20);
class C17 extends Set {

    [v12] = v12;

}