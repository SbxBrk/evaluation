
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Set();
FuzzerInjectionPoint(2);
function f2() {
FuzzerInjectionPoint(3);
    const v7 = {

        p(a4, a5) {
FuzzerInjectionPoint(5);
            let v6 = new WebAssembly.Global({ value: "f64", mutable: false }, 4.319357700079234e+307);
FuzzerInjectionPoint(6);
            return v6;
FuzzerInjectionPoint(7);
        },

    };
FuzzerInjectionPoint(9);
    const v9 = v7["p"]();
FuzzerInjectionPoint(10);
    v9.dotAll = v1;
FuzzerInjectionPoint(11);
    v9.dotAll;
FuzzerInjectionPoint(12);
    return f2;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
const v11 = f2();
FuzzerInjectionPoint(15);
f2();
FuzzerInjectionPoint(16);
const v13 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(17);
function f14(a15, a16) {
FuzzerInjectionPoint(18);
    %OptimizeFunctionOnNextCall(v11);
FuzzerInjectionPoint(19);
    v11();
FuzzerInjectionPoint(20);
}
FuzzerInjectionPoint(21);
v13.toString = f14;
FuzzerInjectionPoint(22);
class C18 extends Set {

    [v13] = v13;

}