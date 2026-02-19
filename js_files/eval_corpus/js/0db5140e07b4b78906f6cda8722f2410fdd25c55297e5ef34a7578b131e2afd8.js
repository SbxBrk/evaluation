
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {

    const v5 = {

        p(a2, a3) {
FuzzerInjectionPoint(4);
            let v4 = new WebAssembly.Global({ value: "f64", mutable: false }, 4.319357700079234e+307);
FuzzerInjectionPoint(5);
            return v4;
FuzzerInjectionPoint(6);
        },

    };
FuzzerInjectionPoint(8);
    v5["p"]().constructor;
FuzzerInjectionPoint(9);
    const v10 = {

        get f() {
FuzzerInjectionPoint(11);
            return this;
FuzzerInjectionPoint(12);
        },

    };
FuzzerInjectionPoint(14);
    return f0;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
const v11 = f0();
FuzzerInjectionPoint(17);
f0();
FuzzerInjectionPoint(18);
const v14 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(19);
function f15(a16, a17) {
FuzzerInjectionPoint(20);
    %OptimizeFunctionOnNextCall(v11);
FuzzerInjectionPoint(21);
    v11();
FuzzerInjectionPoint(22);
}
FuzzerInjectionPoint(23);
v14.toString = f15;
FuzzerInjectionPoint(24);
class C19 extends Set {

    [v14] = v14;

}