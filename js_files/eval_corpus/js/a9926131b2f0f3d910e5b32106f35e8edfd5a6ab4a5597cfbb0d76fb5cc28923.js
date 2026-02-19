
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Set();
FuzzerInjectionPoint(2);
function f2() {
FuzzerInjectionPoint(3);
    let [v3] = v1;
FuzzerInjectionPoint(4);
    const v10 = {

        p(a5, a6) {
FuzzerInjectionPoint(6);
            let v7 = new WebAssembly.Global({ value: "f64", mutable: false }, 4.319357700079234e+307);
FuzzerInjectionPoint(7);
            function f8() {
FuzzerInjectionPoint(8);
                for (let v9 = 0; v9 < 5; v9++) {
FuzzerInjectionPoint(9);
                }
FuzzerInjectionPoint(10);
                return this;
FuzzerInjectionPoint(11);
            }
FuzzerInjectionPoint(12);
            v7.valueOf = f8;
FuzzerInjectionPoint(13);
            return v7;
FuzzerInjectionPoint(14);
        },

    };
FuzzerInjectionPoint(16);
    const v12 = v10["p"]();
FuzzerInjectionPoint(17);
    v12.valueOf(v12, v1);
FuzzerInjectionPoint(18);
    v12.valueOf();
FuzzerInjectionPoint(19);
    return f2;
FuzzerInjectionPoint(20);
}
FuzzerInjectionPoint(21);
const v15 = f2();
FuzzerInjectionPoint(22);
f2();
FuzzerInjectionPoint(23);
const v17 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(24);
function f18(a19, a20) {
FuzzerInjectionPoint(25);
    %OptimizeFunctionOnNextCall(v15);
FuzzerInjectionPoint(26);
    v15();
FuzzerInjectionPoint(27);
}
FuzzerInjectionPoint(28);
v17.toString = f18;
FuzzerInjectionPoint(29);
class C22 extends Set {

    [v17] = v17;

}