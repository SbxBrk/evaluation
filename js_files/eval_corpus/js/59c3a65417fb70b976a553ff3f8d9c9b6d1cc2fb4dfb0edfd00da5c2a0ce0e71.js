
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    const v6 = {

        p(a3, a4) {
FuzzerInjectionPoint(4);
            return a3 ^ "4Eh";
FuzzerInjectionPoint(5);
        },

    };
FuzzerInjectionPoint(7);
    v6["p"]();
FuzzerInjectionPoint(8);
    return f1;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
const v9 = f1();
FuzzerInjectionPoint(11);
f1();
FuzzerInjectionPoint(12);
const v12 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(13);
function f13(a14, a15) {
FuzzerInjectionPoint(14);
    %OptimizeFunctionOnNextCall(v9);
FuzzerInjectionPoint(15);
    v9();
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
v12.toString = f13;
FuzzerInjectionPoint(18);
class C17 extends Set {

    [v12] = v12;

}