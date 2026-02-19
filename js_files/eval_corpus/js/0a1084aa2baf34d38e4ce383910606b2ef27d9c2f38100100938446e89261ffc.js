
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-11311];
FuzzerInjectionPoint(2);
function f4() {
FuzzerInjectionPoint(3);
    const v5 = Set ?? Set;
FuzzerInjectionPoint(4);
    const v16 = {

        p(a7, a8) {
FuzzerInjectionPoint(6);
            a8[0];
FuzzerInjectionPoint(7);
            let v10 = new WebAssembly.Global({ value: "f64", mutable: false }, 4.319357700079234e+307);
FuzzerInjectionPoint(8);
            -"function";
FuzzerInjectionPoint(9);
            Set << v5;
FuzzerInjectionPoint(10);
            v0["keys"]();
FuzzerInjectionPoint(11);
            return a8 < "keys";
FuzzerInjectionPoint(12);
        },

    };
FuzzerInjectionPoint(14);
    try { v16.p(f4, 1073741824); } catch (e) {}
FuzzerInjectionPoint(15);
    return f4;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
const v18 = f4();
FuzzerInjectionPoint(18);
f4();
FuzzerInjectionPoint(19);
const v20 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(20);
function f21(a22, a23) {
FuzzerInjectionPoint(21);
    %OptimizeFunctionOnNextCall(v18);
FuzzerInjectionPoint(22);
    v18();
FuzzerInjectionPoint(23);
    return a22;
FuzzerInjectionPoint(24);
}
FuzzerInjectionPoint(25);
v20.toString = f21;
FuzzerInjectionPoint(26);
class C25 extends Set {

    [v20] = v20;

}