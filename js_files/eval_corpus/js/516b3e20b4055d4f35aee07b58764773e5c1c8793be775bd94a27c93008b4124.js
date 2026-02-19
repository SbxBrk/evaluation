
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    const v9 = {

        p(a3, a4) {
FuzzerInjectionPoint(4);
            const v7 = Array(65537);
FuzzerInjectionPoint(5);
            const v8 = ("I").length;
FuzzerInjectionPoint(6);
            v7.length %= v8;
FuzzerInjectionPoint(7);
            return v8;
FuzzerInjectionPoint(8);
        },

    };
FuzzerInjectionPoint(10);
    v9.p("I");
FuzzerInjectionPoint(11);
    return f1;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
const v11 = f1();
FuzzerInjectionPoint(14);
f1();
FuzzerInjectionPoint(15);
const v14 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(16);
function f15(a16, a17) {
FuzzerInjectionPoint(17);
    %OptimizeFunctionOnNextCall(v11);
FuzzerInjectionPoint(18);
    v11();
FuzzerInjectionPoint(19);
}
FuzzerInjectionPoint(20);
v14.toString = f15;
FuzzerInjectionPoint(21);
class C19 extends Set {

    [v14] = v14;

}