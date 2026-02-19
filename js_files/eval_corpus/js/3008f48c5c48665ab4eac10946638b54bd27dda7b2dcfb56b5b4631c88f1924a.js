
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = {};
FuzzerInjectionPoint(2);
const v3 = new Set();
FuzzerInjectionPoint(3);
function f4() {
FuzzerInjectionPoint(4);
    let [v5] = v3;
FuzzerInjectionPoint(5);
    const v10 = {

        p(a7, a8) {
FuzzerInjectionPoint(7);
            let v9 = new WebAssembly.Global({ value: "f64", mutable: false }, 4.319357700079234e+307);
FuzzerInjectionPoint(8);
            return v9;
FuzzerInjectionPoint(9);
        },

    };
FuzzerInjectionPoint(11);
    const v12 = v10["p"]("p", "p");
FuzzerInjectionPoint(12);
    let v13;
FuzzerInjectionPoint(13);
    try { v13 = v12.valueOf(); } catch (e) {}
FuzzerInjectionPoint(14);
    v13 >>> v13;
FuzzerInjectionPoint(15);
    return f4;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
const v15 = f4();
FuzzerInjectionPoint(18);
f4();
FuzzerInjectionPoint(19);
const v17 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(20);
function f18(a19, a20) {
FuzzerInjectionPoint(21);
    %OptimizeFunctionOnNextCall(v15);
FuzzerInjectionPoint(22);
    v15();
FuzzerInjectionPoint(23);
}
FuzzerInjectionPoint(24);
v17.toString = f18;
FuzzerInjectionPoint(25);
class C22 extends Set {

    [v17] = v17;

}