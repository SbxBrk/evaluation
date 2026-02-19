
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2() {
FuzzerInjectionPoint(2);
    const v7 = {

        p(a4, a5) {
FuzzerInjectionPoint(4);
            a5 > a5;
FuzzerInjectionPoint(5);
            return Set;
FuzzerInjectionPoint(6);
        },

    };
FuzzerInjectionPoint(8);
    v7.p(f2, 1073741824);
FuzzerInjectionPoint(9);
    v7["p"]("p", "p");
FuzzerInjectionPoint(10);
    return f2;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
const v11 = f2();
FuzzerInjectionPoint(13);
f2();
FuzzerInjectionPoint(14);
const v13 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(15);
function f14(a15, a16) {
FuzzerInjectionPoint(16);
    %OptimizeFunctionOnNextCall(v11);
FuzzerInjectionPoint(17);
    v11();
FuzzerInjectionPoint(18);
    return a16;
FuzzerInjectionPoint(19);
}
FuzzerInjectionPoint(20);
v13.toString = f14;
FuzzerInjectionPoint(21);
class C18 extends Set {

    [v13] = v13;

}