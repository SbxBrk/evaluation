
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    const v7 = {

        p(a3, a4) {
FuzzerInjectionPoint(4);
            a4[0];
FuzzerInjectionPoint(5);
            let v6 = new WebAssembly.Global({ value: "f64", mutable: false }, 4.319357700079234e+307);
FuzzerInjectionPoint(6);
            return v6;
FuzzerInjectionPoint(7);
        },

    };
FuzzerInjectionPoint(9);
    try { v7.p(f1, 1073741824); } catch (e) {}
FuzzerInjectionPoint(10);
    const v10 = v7["p"]("p", "p");
FuzzerInjectionPoint(11);
    try { v10.valueOf(); } catch (e) {}
FuzzerInjectionPoint(12);
    const v12 = v10.dotAll;
FuzzerInjectionPoint(13);
    v12 ?? v12;
FuzzerInjectionPoint(14);
    const v15 = {

        get f() {
FuzzerInjectionPoint(16);
            return 1073741824;
FuzzerInjectionPoint(17);
        },

    };
FuzzerInjectionPoint(19);
    return f1;
FuzzerInjectionPoint(20);
}
FuzzerInjectionPoint(21);
const v16 = f1();
FuzzerInjectionPoint(22);
f1();
FuzzerInjectionPoint(23);
const v19 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(24);
function f20(a21, a22) {
FuzzerInjectionPoint(25);
    %OptimizeFunctionOnNextCall(v16);
FuzzerInjectionPoint(26);
    v16();
FuzzerInjectionPoint(27);
}
FuzzerInjectionPoint(28);
v19.toString = f20;
FuzzerInjectionPoint(29);
class C24 extends Set {

    [v19] = v19;

}