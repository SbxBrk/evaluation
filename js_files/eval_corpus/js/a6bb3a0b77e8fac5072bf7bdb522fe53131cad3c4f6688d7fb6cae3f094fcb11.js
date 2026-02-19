
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    const v8 = {

        p(a3, a4) {
FuzzerInjectionPoint(4);
            const t0 = a3.constructor;
FuzzerInjectionPoint(5);
            t0().length;
FuzzerInjectionPoint(6);
            return a4;
FuzzerInjectionPoint(7);
        },

    };
FuzzerInjectionPoint(9);
    v8.p(f1);
FuzzerInjectionPoint(10);
    v8["p"]("p");
FuzzerInjectionPoint(11);
    return f1;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
const v12 = f1();
FuzzerInjectionPoint(14);
f1();
FuzzerInjectionPoint(15);
const v14 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(16);
function f15(a16, a17) {
FuzzerInjectionPoint(17);
    %OptimizeFunctionOnNextCall(v12);
FuzzerInjectionPoint(18);
    v12();
FuzzerInjectionPoint(19);
}
FuzzerInjectionPoint(20);
v14.toString = f15;
FuzzerInjectionPoint(21);
class C19 extends Set {

    [v14] = v14;

}