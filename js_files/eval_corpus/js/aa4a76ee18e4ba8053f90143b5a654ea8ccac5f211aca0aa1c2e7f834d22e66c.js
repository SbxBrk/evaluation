
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    const v6 = {

        ..."M",

        p(a3, a4) {
FuzzerInjectionPoint(5);
            let v5 = new WebAssembly.Global({ value: "f64", mutable: false }, 4.319357700079234e+307);
FuzzerInjectionPoint(6);
            return v5;
FuzzerInjectionPoint(7);
        },

    };
FuzzerInjectionPoint(9);
    const v8 = v6["p"]();
FuzzerInjectionPoint(10);
    v8.constructor.bind(v8);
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