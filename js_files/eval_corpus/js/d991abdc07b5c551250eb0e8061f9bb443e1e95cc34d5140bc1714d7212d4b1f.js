
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Set();
FuzzerInjectionPoint(2);
function f2() {
FuzzerInjectionPoint(3);
    const v9 = {

        p(a4, a5) {
FuzzerInjectionPoint(5);
            const v6 = a4.constructor;
FuzzerInjectionPoint(6);
            v6(v1, Set, v6).endsWith(v1);
FuzzerInjectionPoint(7);
            return Set;
FuzzerInjectionPoint(8);
        },

    };
FuzzerInjectionPoint(10);
    v9["p"]("p");
FuzzerInjectionPoint(11);
    return f2;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
const v12 = f2();
FuzzerInjectionPoint(14);
f2();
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