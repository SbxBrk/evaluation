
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
            return Set;
FuzzerInjectionPoint(9);
        },

    };
FuzzerInjectionPoint(11);
    let v10 = 0;
FuzzerInjectionPoint(12);
    v10 % v10;
FuzzerInjectionPoint(13);
    for (let i = 0; i < 5; i++) {
FuzzerInjectionPoint(14);
        v1.entries();
FuzzerInjectionPoint(15);
        v10++;
FuzzerInjectionPoint(16);
    }
FuzzerInjectionPoint(17);
    v8["p"]();
FuzzerInjectionPoint(18);
    return f2;
FuzzerInjectionPoint(19);
}
FuzzerInjectionPoint(20);
f2();
FuzzerInjectionPoint(21);
const v16 = f2();
FuzzerInjectionPoint(22);
const v17 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(23);
function f18(a19, a20) {
FuzzerInjectionPoint(24);
    %OptimizeFunctionOnNextCall(v16);
FuzzerInjectionPoint(25);
    v16();
FuzzerInjectionPoint(26);
}
FuzzerInjectionPoint(27);
v17.toString = f18;
FuzzerInjectionPoint(28);
class C22 extends Set {

    [v17] = v17;

}