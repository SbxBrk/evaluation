
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    const v8 = {

        p(a3, a4) {
FuzzerInjectionPoint(4);
            const v5 = a3.codePointAt();
FuzzerInjectionPoint(5);
            let v6 = v5 % v5;
FuzzerInjectionPoint(6);
            v6--;
FuzzerInjectionPoint(7);
            return this;
FuzzerInjectionPoint(8);
        },

    };
FuzzerInjectionPoint(10);
    v8["p"]("p");
FuzzerInjectionPoint(11);
    return f1;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f1();
FuzzerInjectionPoint(14);
const v12 = f1();
FuzzerInjectionPoint(15);
const v13 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(16);
function f14(a15, a16) {
FuzzerInjectionPoint(17);
    %OptimizeFunctionOnNextCall(v12);
FuzzerInjectionPoint(18);
    v12();
FuzzerInjectionPoint(19);
    return a15;
FuzzerInjectionPoint(20);
}
FuzzerInjectionPoint(21);
v13.toString = f14;
FuzzerInjectionPoint(22);
class C18 extends Set {

    [v13] = v13;

}