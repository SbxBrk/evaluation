
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-39826,-9007199254740991,16,7];
FuzzerInjectionPoint(2);
function f2() {
FuzzerInjectionPoint(3);
    const v7 = {

        p(a4, a5) {
FuzzerInjectionPoint(5);
            for (let v6 = 0; v6 < 5; v6++) {
FuzzerInjectionPoint(6);
                v6 **= v0;
FuzzerInjectionPoint(7);
            }
FuzzerInjectionPoint(8);
            return this;
FuzzerInjectionPoint(9);
        },

    };
FuzzerInjectionPoint(11);
    v7.p(v7, v7, v7, v7);
FuzzerInjectionPoint(12);
    return f2;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
const v9 = f2();
FuzzerInjectionPoint(15);
f2();
FuzzerInjectionPoint(16);
const v11 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(17);
function f12(a13, a14) {
FuzzerInjectionPoint(18);
    %OptimizeFunctionOnNextCall(v9);
FuzzerInjectionPoint(19);
    v9();
FuzzerInjectionPoint(20);
}
FuzzerInjectionPoint(21);
v11.toString = f12;
FuzzerInjectionPoint(22);
class C16 extends Set {

    [v11] = v11;

}