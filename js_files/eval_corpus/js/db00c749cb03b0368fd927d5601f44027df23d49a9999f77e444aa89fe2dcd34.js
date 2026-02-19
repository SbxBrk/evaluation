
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
            class C6 extends Array {

            }
FuzzerInjectionPoint(7);
            new C6();
FuzzerInjectionPoint(8);
            return v4;
FuzzerInjectionPoint(9);
        },

    };
FuzzerInjectionPoint(11);
    v8["p"]().valueOf();
FuzzerInjectionPoint(12);
    return f0;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
const v12 = f0();
FuzzerInjectionPoint(15);
f0();
FuzzerInjectionPoint(16);
const v15 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(17);
function f16(a17, a18) {
FuzzerInjectionPoint(18);
    %OptimizeFunctionOnNextCall(v12);
FuzzerInjectionPoint(19);
    v12();
FuzzerInjectionPoint(20);
}
FuzzerInjectionPoint(21);
v15.toString = f16;
FuzzerInjectionPoint(22);
class C20 extends Set {

    [v15] = v15;

}