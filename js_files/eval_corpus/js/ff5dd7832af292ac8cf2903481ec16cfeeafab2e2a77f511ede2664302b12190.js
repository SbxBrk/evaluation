
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    const v7 = {

        p(a3, a4) {
FuzzerInjectionPoint(4);
            a4 % a4;
FuzzerInjectionPoint(5);
            let v6 = new WebAssembly.Global({ value: "f64", mutable: false }, 4.319357700079234e+307);
FuzzerInjectionPoint(6);
            return v6;
FuzzerInjectionPoint(7);
        },

    };
FuzzerInjectionPoint(9);
    const v9 = v7["p"]("p", "p");
FuzzerInjectionPoint(10);
    const v10 = v9 >>> v9;
FuzzerInjectionPoint(11);
    v10 != v10;
FuzzerInjectionPoint(12);
    return f1;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
const v12 = f1();
FuzzerInjectionPoint(15);
f1();
FuzzerInjectionPoint(16);
const v14 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(17);
function f15(a16, a17) {
FuzzerInjectionPoint(18);
    %OptimizeFunctionOnNextCall(v12);
FuzzerInjectionPoint(19);
    v12();
FuzzerInjectionPoint(20);
}
FuzzerInjectionPoint(21);
v14.toString = f15;
FuzzerInjectionPoint(22);
class C19 extends Set {

    [v14] = v14;

}