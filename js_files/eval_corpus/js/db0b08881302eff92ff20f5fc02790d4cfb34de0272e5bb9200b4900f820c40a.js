
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = 5.0;
FuzzerInjectionPoint(2);
function f2() {
FuzzerInjectionPoint(3);
    const v3 = Set[0];
FuzzerInjectionPoint(4);
    const v7 = {

        p(a5, a6) {
FuzzerInjectionPoint(6);
            v0 >>= v3;
FuzzerInjectionPoint(7);
            return this;
FuzzerInjectionPoint(8);
        },

    };
FuzzerInjectionPoint(10);
    v7["p"]();
FuzzerInjectionPoint(11);
    return f2;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
const v10 = f2();
FuzzerInjectionPoint(14);
f2();
FuzzerInjectionPoint(15);
const v12 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(16);
function f13(a14, a15) {
FuzzerInjectionPoint(17);
    %OptimizeFunctionOnNextCall(v10);
FuzzerInjectionPoint(18);
    v10();
FuzzerInjectionPoint(19);
    return a14;
FuzzerInjectionPoint(20);
}
FuzzerInjectionPoint(21);
v12.toString = f13;
FuzzerInjectionPoint(22);
class C17 extends Set {

    [v12] = v12;

}