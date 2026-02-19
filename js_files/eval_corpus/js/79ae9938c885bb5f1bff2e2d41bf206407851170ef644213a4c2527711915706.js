
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v8 = {

        p(a2, a3) {
FuzzerInjectionPoint(4);
            let v4 = new WebAssembly.Global({ value: "f64", mutable: false }, 4.319357700079234e+307);
FuzzerInjectionPoint(5);
            eval();
FuzzerInjectionPoint(6);
            v4.valueOf();
FuzzerInjectionPoint(7);
            return v4;
FuzzerInjectionPoint(8);
        },

    };
FuzzerInjectionPoint(10);
    v8["p"]();
FuzzerInjectionPoint(11);
    return f0;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
const v11 = f0();
FuzzerInjectionPoint(14);
f0();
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