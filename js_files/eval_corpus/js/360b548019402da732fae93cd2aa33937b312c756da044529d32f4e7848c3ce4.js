
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2() {
FuzzerInjectionPoint(2);
    const v8 = {

        p(a4, a5) {
FuzzerInjectionPoint(4);
            this.d = this;
FuzzerInjectionPoint(5);
            let v6 = new WebAssembly.Global({ value: "f64", mutable: false }, 4.319357700079234e+307);
FuzzerInjectionPoint(6);
            try { v6.valueOf(); } catch (e) {}
FuzzerInjectionPoint(7);
            return v6;
FuzzerInjectionPoint(8);
        },

    };
FuzzerInjectionPoint(10);
    const v10 = v8["p"]();
FuzzerInjectionPoint(11);
    try { v10.valueOf(); } catch (e) {}
FuzzerInjectionPoint(12);
    const v12 = v10.constructor;
FuzzerInjectionPoint(13);
    try { new v12(2147483649); } catch (e) {}
FuzzerInjectionPoint(14);
    const v15 = {

        get f() {
FuzzerInjectionPoint(16);
            return this;
FuzzerInjectionPoint(17);
        },

    };
FuzzerInjectionPoint(19);
    return f2;
FuzzerInjectionPoint(20);
}
FuzzerInjectionPoint(21);
const v16 = f2();
FuzzerInjectionPoint(22);
v16.arguments = v16;
FuzzerInjectionPoint(23);
f2();
FuzzerInjectionPoint(24);
const v19 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(25);
function f20(a21, a22) {
FuzzerInjectionPoint(26);
    %OptimizeFunctionOnNextCall(v16);
FuzzerInjectionPoint(27);
    const v23 = v16();
FuzzerInjectionPoint(28);
    v23.caller = v23;
FuzzerInjectionPoint(29);
}
FuzzerInjectionPoint(30);
v19.toString = f20;
FuzzerInjectionPoint(31);
class C24 extends Set {

    [v19] = v19;

}