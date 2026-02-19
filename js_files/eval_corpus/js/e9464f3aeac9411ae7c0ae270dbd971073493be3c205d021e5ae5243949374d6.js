
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v5 = {

        p(a2, a3) {
FuzzerInjectionPoint(4);
            this.d = this;
FuzzerInjectionPoint(5);
            let v4 = new WebAssembly.Global({ value: "f64", mutable: false }, 4.319357700079234e+307);
FuzzerInjectionPoint(6);
            return v4;
FuzzerInjectionPoint(7);
        },

    };
FuzzerInjectionPoint(9);
    try { v5.p(v5); } catch (e) {}
FuzzerInjectionPoint(10);
    v5["p"]();
FuzzerInjectionPoint(11);
    const v10 = {

        get f() {
FuzzerInjectionPoint(13);
            return f0;
FuzzerInjectionPoint(14);
        },

    };
FuzzerInjectionPoint(16);
    return f0;
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
const v11 = f0();
FuzzerInjectionPoint(19);
f0();
FuzzerInjectionPoint(20);
const v14 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(21);
function f15(a16, a17) {
FuzzerInjectionPoint(22);
    %OptimizeFunctionOnNextCall(v11);
FuzzerInjectionPoint(23);
    v11();
FuzzerInjectionPoint(24);
}
FuzzerInjectionPoint(25);
v14.toString = f15;
FuzzerInjectionPoint(26);
class C19 extends Set {

    [v14] = v14;

}