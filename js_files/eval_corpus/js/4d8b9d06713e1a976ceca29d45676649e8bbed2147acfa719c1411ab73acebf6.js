
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2() {
FuzzerInjectionPoint(2);
    const v6 = {

        p(a4, a5) {
FuzzerInjectionPoint(4);
            return a4;
FuzzerInjectionPoint(5);
        },

    };
FuzzerInjectionPoint(7);
    Set[-1073741824] /= v6["p"]();
FuzzerInjectionPoint(8);
    return f2;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
const v9 = f2();
FuzzerInjectionPoint(11);
f2();
FuzzerInjectionPoint(12);
const v11 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(13);
function f12(a13, a14) {
FuzzerInjectionPoint(14);
    %OptimizeFunctionOnNextCall(v9);
FuzzerInjectionPoint(15);
    v9();
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
v11.toString = f12;
FuzzerInjectionPoint(18);
class C16 extends Set {

    [v11] = v11;

}