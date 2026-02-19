
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Set();
FuzzerInjectionPoint(2);
function f2() {
FuzzerInjectionPoint(3);
    let [v3] = v1;
FuzzerInjectionPoint(4);
    const v8 = {

        p(a5, a6) {
FuzzerInjectionPoint(6);
            for (let v7 = 0; v7 < 5; v7++) {
FuzzerInjectionPoint(7);
            }
FuzzerInjectionPoint(8);
            return v3;
FuzzerInjectionPoint(9);
        },

    };
FuzzerInjectionPoint(11);
    v8["p"]();
FuzzerInjectionPoint(12);
    return f2;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
const v11 = f2();
FuzzerInjectionPoint(15);
f2();
FuzzerInjectionPoint(16);
const v13 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(17);
function f14(a15, a16) {
FuzzerInjectionPoint(18);
    %OptimizeFunctionOnNextCall(v11);
FuzzerInjectionPoint(19);
    v11();
FuzzerInjectionPoint(20);
}
FuzzerInjectionPoint(21);
v13.toString = f14;
FuzzerInjectionPoint(22);
[v13];
FuzzerInjectionPoint(23);
class C19 extends Set {

    [v13] = v13;

}