
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0(a2, a3, a4, a5) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f7() {
FuzzerInjectionPoint(5);
    const v12 = {

        p(a9, a10) {
FuzzerInjectionPoint(7);
            class C11 extends F0 {

                static [f7];

            }
FuzzerInjectionPoint(10);
            return f7;
FuzzerInjectionPoint(11);
        },

    };
FuzzerInjectionPoint(13);
    v12.p();
FuzzerInjectionPoint(14);
    v12["p"]();
FuzzerInjectionPoint(15);
    return f7;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
const v16 = f7();
FuzzerInjectionPoint(18);
f7();
FuzzerInjectionPoint(19);
const v18 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(20);
function f19(a20, a21) {
FuzzerInjectionPoint(21);
    %OptimizeFunctionOnNextCall(v16);
FuzzerInjectionPoint(22);
    v16();
FuzzerInjectionPoint(23);
}
FuzzerInjectionPoint(24);
v18.toString = f19;
FuzzerInjectionPoint(25);
class C23 extends Set {

    [v18] = v18;

}