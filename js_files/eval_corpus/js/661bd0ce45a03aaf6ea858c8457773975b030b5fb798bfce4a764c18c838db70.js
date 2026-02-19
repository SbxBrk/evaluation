
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2() {
FuzzerInjectionPoint(2);
    const v7 = {

        p(a4, a5) {
FuzzerInjectionPoint(4);
            return a5 <= a5;
FuzzerInjectionPoint(5);
        },

    };
FuzzerInjectionPoint(7);
    v7.p(f2, 1073741824);
FuzzerInjectionPoint(8);
    v7["p"]("p", "p");
FuzzerInjectionPoint(9);
    return f2;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
const v11 = f2();
FuzzerInjectionPoint(12);
f2();
FuzzerInjectionPoint(13);
const v13 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(14);
function f14(a15, a16) {
FuzzerInjectionPoint(15);
    %OptimizeFunctionOnNextCall(v11);
FuzzerInjectionPoint(16);
    v11();
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
v13.toString = f14;
FuzzerInjectionPoint(19);
class C18 extends Set {

    [v13] = v13;

}