
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = /(?:a+)?pfoo(?<!bar)baz/udsgi;
FuzzerInjectionPoint(2);
const v2 = new Set();
FuzzerInjectionPoint(3);
function f3() {
FuzzerInjectionPoint(4);
    let [v4] = v2;
FuzzerInjectionPoint(5);
    const v18 = {

        get a() {
FuzzerInjectionPoint(7);
        },

        p(a7, a8) {
FuzzerInjectionPoint(9);
            this.f = this;
FuzzerInjectionPoint(10);
            const v9 = a7.name;
FuzzerInjectionPoint(11);
            try { v9(v0); } catch (e) {}
FuzzerInjectionPoint(12);
            const v11 = a8[0];
FuzzerInjectionPoint(13);
            const v12 = v11 ?? v11;
FuzzerInjectionPoint(14);
            v12 ?? v12;
FuzzerInjectionPoint(15);
            const v14 = v12 ?? v12;
FuzzerInjectionPoint(16);
            v14 ?? v14;
FuzzerInjectionPoint(17);
            let v16 = new WebAssembly.Global({ value: "f64", mutable: false }, 4.319357700079234e+307);
FuzzerInjectionPoint(18);
            try { v16.type(); } catch (e) {}
FuzzerInjectionPoint(19);
        },

    };
FuzzerInjectionPoint(21);
    try { v18.p(f3); } catch (e) {}
FuzzerInjectionPoint(22);
    v18["p"]("p", "p");
FuzzerInjectionPoint(23);
    return f3;
FuzzerInjectionPoint(24);
}
FuzzerInjectionPoint(25);
const v22 = f3();
FuzzerInjectionPoint(26);
f3();
FuzzerInjectionPoint(27);
const v24 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(28);
function f25(a26, a27) {
FuzzerInjectionPoint(29);
    %OptimizeFunctionOnNextCall(v22);
FuzzerInjectionPoint(30);
    v22();
FuzzerInjectionPoint(31);
}
FuzzerInjectionPoint(32);
v24.toString = f25;
FuzzerInjectionPoint(33);
class C29 extends Set {

    [v24] = v24;

}