
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2() {
FuzzerInjectionPoint(2);
    const v11 = {

        p(a4, a5) {
FuzzerInjectionPoint(4);
            a5 ?? a5;
FuzzerInjectionPoint(5);
            this.d = this;
FuzzerInjectionPoint(6);
            let v7 = new WebAssembly.Global({ value: "f64", mutable: false }, 4.319357700079234e+307);
FuzzerInjectionPoint(7);
            try { v7.type(); } catch (e) {}
FuzzerInjectionPoint(8);
            let v9;
FuzzerInjectionPoint(9);
            try { v9 = v7.valueOf(); } catch (e) {}
FuzzerInjectionPoint(10);
            v9 - v9;
FuzzerInjectionPoint(11);
            return v7;
FuzzerInjectionPoint(12);
        },

    };
FuzzerInjectionPoint(14);
    try { v11.p(v11, v11); } catch (e) {}
FuzzerInjectionPoint(15);
    const t14 = "p";
FuzzerInjectionPoint(16);
    t14[0] = "p";
FuzzerInjectionPoint(17);
    const v14 = v11["p"]();
FuzzerInjectionPoint(18);
    let v15;
FuzzerInjectionPoint(19);
    try { v15 = v14.valueOf(); } catch (e) {}
FuzzerInjectionPoint(20);
    v15--;
FuzzerInjectionPoint(21);
    const v17 = v14.constructor;
FuzzerInjectionPoint(22);
    try { new v17(53302); } catch (e) {}
FuzzerInjectionPoint(23);
    try { new v17(2147483649); } catch (e) {}
FuzzerInjectionPoint(24);
    const v21 = {

        get f() {
FuzzerInjectionPoint(26);
        },

    };
FuzzerInjectionPoint(28);
    return f2;
FuzzerInjectionPoint(29);
}
FuzzerInjectionPoint(30);
const v22 = f2();
FuzzerInjectionPoint(31);
v22.arguments = v22;
FuzzerInjectionPoint(32);
f2();
FuzzerInjectionPoint(33);
const v25 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(34);
function f26(a27, a28) {
FuzzerInjectionPoint(35);
    %OptimizeFunctionOnNextCall(v22);
FuzzerInjectionPoint(36);
    v22();
FuzzerInjectionPoint(37);
    return a28;
FuzzerInjectionPoint(38);
}
FuzzerInjectionPoint(39);
v25.toString = f26;
FuzzerInjectionPoint(40);
class C30 extends Set {

    [v25] = v25;

}