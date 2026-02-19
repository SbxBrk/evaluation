
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
~-9223372036854775808;
FuzzerInjectionPoint(2);
function f8() {
FuzzerInjectionPoint(3);
    const v15 = {

        p(a10, a11) {
FuzzerInjectionPoint(5);
            let v12 = new WebAssembly.Global({ value: "f64", mutable: false }, 4.319357700079234e+307);
FuzzerInjectionPoint(6);
            const v13 = v12.valueOf();
FuzzerInjectionPoint(7);
            v13 | v13;
FuzzerInjectionPoint(8);
            return this;
FuzzerInjectionPoint(9);
        },

    };
FuzzerInjectionPoint(11);
    v15["p"]();
FuzzerInjectionPoint(12);
    return f8;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
f8();
FuzzerInjectionPoint(15);
const v19 = f8();
FuzzerInjectionPoint(16);
const v21 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(17);
function f22(a23, a24) {
FuzzerInjectionPoint(18);
    %OptimizeFunctionOnNextCall(v19);
FuzzerInjectionPoint(19);
    v19();
FuzzerInjectionPoint(20);
    return a23;
FuzzerInjectionPoint(21);
}
FuzzerInjectionPoint(22);
v21.toString = f22;
FuzzerInjectionPoint(23);
class C26 extends Set {

    [v21] = v21;

}