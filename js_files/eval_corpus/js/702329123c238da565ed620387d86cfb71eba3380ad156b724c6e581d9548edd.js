
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-11311];
FuzzerInjectionPoint(2);
function f2() {
FuzzerInjectionPoint(3);
    const v22 = {

        p(a4, a5) {
FuzzerInjectionPoint(5);
            v0["keys"]().next();
FuzzerInjectionPoint(6);
            function f9() {
FuzzerInjectionPoint(7);
                function f10(a11, a12, a13) {
FuzzerInjectionPoint(8);
                    function F14(a16, a17, a18, a19) {
FuzzerInjectionPoint(9);
                        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(10);
                    }
FuzzerInjectionPoint(11);
                    F14.arguments = F14;
FuzzerInjectionPoint(12);
                    return f10;
FuzzerInjectionPoint(13);
                }
FuzzerInjectionPoint(14);
                f10(f9, f9, a5);
FuzzerInjectionPoint(15);
                return v0;
FuzzerInjectionPoint(16);
            }
FuzzerInjectionPoint(17);
            f9();
FuzzerInjectionPoint(18);
            return v0;
FuzzerInjectionPoint(19);
        },

    };
FuzzerInjectionPoint(21);
    v22.p(v0, Set, f2, v22);
FuzzerInjectionPoint(22);
    return f2;
FuzzerInjectionPoint(23);
}
FuzzerInjectionPoint(24);
const v24 = f2();
FuzzerInjectionPoint(25);
f2();
FuzzerInjectionPoint(26);
const v26 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(27);
function f27(a28, a29) {
FuzzerInjectionPoint(28);
    %OptimizeFunctionOnNextCall(v24);
FuzzerInjectionPoint(29);
    v24();
FuzzerInjectionPoint(30);
    return a29;
FuzzerInjectionPoint(31);
}
FuzzerInjectionPoint(32);
v26.toString = f27;
FuzzerInjectionPoint(33);
class C31 extends Set {

    [v26] = v26;

}