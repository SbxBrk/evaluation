
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    const v6 = {

        p(a3, a4) {
FuzzerInjectionPoint(4);
            a4--;
FuzzerInjectionPoint(5);
            return f1;
FuzzerInjectionPoint(6);
        },

    };
FuzzerInjectionPoint(8);
    v6.p(v6, "I");
FuzzerInjectionPoint(9);
    return f1;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
const v8 = f1();
FuzzerInjectionPoint(12);
f1();
FuzzerInjectionPoint(13);
const v11 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(14);
function f12(a13, a14) {
FuzzerInjectionPoint(15);
    %OptimizeFunctionOnNextCall(v8);
FuzzerInjectionPoint(16);
    v8();
FuzzerInjectionPoint(17);
    return a14;
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
v11.toString = f12;
FuzzerInjectionPoint(20);
class C16 extends Set {

    [v11] = v11;

}