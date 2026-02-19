
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    const v8 = {

        p(a3, a4) {
FuzzerInjectionPoint(4);
            const v5 = a3?.constructor;
FuzzerInjectionPoint(5);
            v5.__lookupSetter__;
FuzzerInjectionPoint(6);
            v5();
FuzzerInjectionPoint(7);
            return Set;
FuzzerInjectionPoint(8);
        },

    };
FuzzerInjectionPoint(10);
    v8.p(f1);
FuzzerInjectionPoint(11);
    v8["p"]("p");
FuzzerInjectionPoint(12);
    return f1;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
f1();
FuzzerInjectionPoint(15);
const v13 = f1();
FuzzerInjectionPoint(16);
const v14 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(17);
function f15(a16, a17) {
FuzzerInjectionPoint(18);
    %OptimizeFunctionOnNextCall(v13);
FuzzerInjectionPoint(19);
    v13();
FuzzerInjectionPoint(20);
}
FuzzerInjectionPoint(21);
v14.toString = f15;
FuzzerInjectionPoint(22);
class C19 extends Set {

    [v14] = v14;

}