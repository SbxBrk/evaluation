
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = 1000000.0;
FuzzerInjectionPoint(2);
v0++;
FuzzerInjectionPoint(3);
class C2 {

}
FuzzerInjectionPoint(5);
const v5 = new Set();
FuzzerInjectionPoint(6);
function f6() {
FuzzerInjectionPoint(7);
    let [v7] = v5;
FuzzerInjectionPoint(8);
    const v13 = {

        p(a9, a10) {
FuzzerInjectionPoint(10);
            a10[0];
FuzzerInjectionPoint(11);
            let v12 = new WebAssembly.Global({ value: "f64", mutable: false }, 4.319357700079234e+307);
FuzzerInjectionPoint(12);
        },

    };
FuzzerInjectionPoint(14);
    try { v13.p(Uint8ClampedArray, v13); } catch (e) {}
FuzzerInjectionPoint(15);
    let v15;
FuzzerInjectionPoint(16);
    try { v15 = v13.p(); } catch (e) {}
FuzzerInjectionPoint(17);
    const t16 = [v15,v0,"p",C2];
FuzzerInjectionPoint(18);
    t16[128] = v13;
FuzzerInjectionPoint(19);
    try { BigInt64Array(); } catch (e) {}
FuzzerInjectionPoint(20);
    Date.parse();
FuzzerInjectionPoint(21);
    return f6;
FuzzerInjectionPoint(22);
}
FuzzerInjectionPoint(23);
const v22 = f6();
FuzzerInjectionPoint(24);
f6();
FuzzerInjectionPoint(25);
const v24 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(26);
function f25(a26, a27) {
FuzzerInjectionPoint(27);
    %OptimizeFunctionOnNextCall(v22);
FuzzerInjectionPoint(28);
    v22();
FuzzerInjectionPoint(29);
}
FuzzerInjectionPoint(30);
v24.toString = f25;
FuzzerInjectionPoint(31);
class C29 extends Set {

    [v24] = v24;

}