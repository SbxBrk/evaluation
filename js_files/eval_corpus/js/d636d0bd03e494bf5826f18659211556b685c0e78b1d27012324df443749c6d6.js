
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Set();
FuzzerInjectionPoint(2);
function f2() {
FuzzerInjectionPoint(3);
    let [v3] = v1;
FuzzerInjectionPoint(4);
    const v9 = {

        p(a5, a6) {
FuzzerInjectionPoint(6);
            a5.codePointAt(v3);
FuzzerInjectionPoint(7);
            let v8 = new WebAssembly.Global({ value: "f64", mutable: false }, 4.319357700079234e+307);
FuzzerInjectionPoint(8);
            v8.f = v8;
FuzzerInjectionPoint(9);
            return v8;
FuzzerInjectionPoint(10);
        },

    };
FuzzerInjectionPoint(12);
    try { v9.p(v9, v3); } catch (e) {}
FuzzerInjectionPoint(13);
    const v12 = v9["p"]("p", "p");
FuzzerInjectionPoint(14);
    try { v12.type(); } catch (e) {}
FuzzerInjectionPoint(15);
    let v14;
FuzzerInjectionPoint(16);
    try { v14 = v12.valueOf(); } catch (e) {}
FuzzerInjectionPoint(17);
    v14++;
FuzzerInjectionPoint(18);
    return f2;
FuzzerInjectionPoint(19);
}
FuzzerInjectionPoint(20);
f2();
FuzzerInjectionPoint(21);
const v17 = f2();
FuzzerInjectionPoint(22);
const v18 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(23);
function f19(a20, a21) {
FuzzerInjectionPoint(24);
    %OptimizeFunctionOnNextCall(v17);
FuzzerInjectionPoint(25);
    v17();
FuzzerInjectionPoint(26);
    return a20;
FuzzerInjectionPoint(27);
}
FuzzerInjectionPoint(28);
v18.toString = f19;
FuzzerInjectionPoint(29);
class C23 extends Set {

    [v18] = v18;

}