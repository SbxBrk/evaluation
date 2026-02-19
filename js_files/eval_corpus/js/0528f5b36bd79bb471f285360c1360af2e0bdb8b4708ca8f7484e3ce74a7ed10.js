
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

    #f = undefined;

    static #h;

}
FuzzerInjectionPoint(5);
const v2 = new C1();
FuzzerInjectionPoint(6);
new C1();
FuzzerInjectionPoint(7);
class C5 extends C1 {

    1073741825 = v2;

}
FuzzerInjectionPoint(10);
new C5();
FuzzerInjectionPoint(11);
new Uint8Array();
FuzzerInjectionPoint(12);
const v15 = new Set();
FuzzerInjectionPoint(13);
function f16() {
FuzzerInjectionPoint(14);
    v15.delete();
FuzzerInjectionPoint(15);
    let [v18] = v15;
FuzzerInjectionPoint(16);
    v15.add(Int16Array);
FuzzerInjectionPoint(17);
    const v26 = {

        p(a21, a22) {
FuzzerInjectionPoint(19);
            const v23 = a22[0];
FuzzerInjectionPoint(20);
            v23 ?? v23;
FuzzerInjectionPoint(21);
            let v25 = new WebAssembly.Global({ value: "f64", mutable: false }, 4.319357700079234e+307);
FuzzerInjectionPoint(22);
        },

    };
FuzzerInjectionPoint(24);
    try { v26.p(f16, 1073741824); } catch (e) {}
FuzzerInjectionPoint(25);
    v26["p"]("p", "p");
FuzzerInjectionPoint(26);
    const v31 = {

        get f() {
FuzzerInjectionPoint(28);
        },

    };
FuzzerInjectionPoint(30);
    return f16;
FuzzerInjectionPoint(31);
}
FuzzerInjectionPoint(32);
const v32 = f16();
FuzzerInjectionPoint(33);
f16();
FuzzerInjectionPoint(34);
const v34 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(35);
function f35(a36, a37) {
FuzzerInjectionPoint(36);
    %OptimizeFunctionOnNextCall(v32);
FuzzerInjectionPoint(37);
    v32();
FuzzerInjectionPoint(38);
}
FuzzerInjectionPoint(39);
v34.toString = f35;
FuzzerInjectionPoint(40);
class C39 extends Set {

    [v34] = v34;

}