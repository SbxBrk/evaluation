
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
const v1 = new C0();
FuzzerInjectionPoint(4);
const v3 = new Set();
FuzzerInjectionPoint(5);
function f4() {
FuzzerInjectionPoint(6);
    let [v5] = v3;
FuzzerInjectionPoint(7);
    const v11 = {

        p(a7, a8) {
FuzzerInjectionPoint(9);
            v1[0];
FuzzerInjectionPoint(10);
            let v10 = new WebAssembly.Global({ value: "f64", mutable: false }, 4.319357700079234e+307);
FuzzerInjectionPoint(11);
            return v10;
FuzzerInjectionPoint(12);
        },

    };
FuzzerInjectionPoint(14);
    try { v11.p(); } catch (e) {}
FuzzerInjectionPoint(15);
    let v13;
FuzzerInjectionPoint(16);
    try { v13 = v11.p(); } catch (e) {}
FuzzerInjectionPoint(17);
    v13.g = v13;
FuzzerInjectionPoint(18);
    try { Uint8Array(); } catch (e) {}
FuzzerInjectionPoint(19);
    function f16() {
FuzzerInjectionPoint(20);
        Array(1820).push();
FuzzerInjectionPoint(21);
    }
FuzzerInjectionPoint(22);
    f16();
FuzzerInjectionPoint(23);
    f16();
FuzzerInjectionPoint(24);
    f16();
FuzzerInjectionPoint(25);
    return f4;
FuzzerInjectionPoint(26);
}
FuzzerInjectionPoint(27);
const v24 = f4();
FuzzerInjectionPoint(28);
f4();
FuzzerInjectionPoint(29);
const v26 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(30);
function f27(a28, a29) {
FuzzerInjectionPoint(31);
    %OptimizeFunctionOnNextCall(v24);
FuzzerInjectionPoint(32);
    v24();
FuzzerInjectionPoint(33);
}
FuzzerInjectionPoint(34);
v26.toString = f27;
FuzzerInjectionPoint(35);
class C31 extends Set {

    [v26] = v26;

}