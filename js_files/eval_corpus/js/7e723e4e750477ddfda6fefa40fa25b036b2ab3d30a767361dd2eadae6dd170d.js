
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
}
FuzzerInjectionPoint(3);
const v5 = new Set();
FuzzerInjectionPoint(4);
function f6() {
FuzzerInjectionPoint(5);
    v5.delete();
FuzzerInjectionPoint(6);
    let [v8] = v5;
FuzzerInjectionPoint(7);
    const v28 = {

        p(a10, a11) {
FuzzerInjectionPoint(9);
            const v12 = a10?.constructor;
FuzzerInjectionPoint(10);
            try { new v12(a11); } catch (e) {}
FuzzerInjectionPoint(11);
            ([]).fill(this, Symbol, 0.48545560648319674, 0.48545560648319674);
FuzzerInjectionPoint(12);
            const v19 = new BigUint64Array();
FuzzerInjectionPoint(13);
            v19[185];
FuzzerInjectionPoint(14);
            a11--;
FuzzerInjectionPoint(15);
            a10.e = a10;
FuzzerInjectionPoint(16);
            const v22 = a11[0];
FuzzerInjectionPoint(17);
            v22 ?? v22;
FuzzerInjectionPoint(18);
            const v24 = v22 ?? v22;
FuzzerInjectionPoint(19);
            v24 ?? v24;
FuzzerInjectionPoint(20);
            let v26 = new WebAssembly.Global({ value: "f64", mutable: false }, 4.319357700079234e+307);
FuzzerInjectionPoint(21);
            v26.valueOf();
FuzzerInjectionPoint(22);
            return v26;
FuzzerInjectionPoint(23);
        },

    };
FuzzerInjectionPoint(25);
    let v29;
FuzzerInjectionPoint(26);
    try { v29 = v28.p(f6, 1073741824); } catch (e) {}
FuzzerInjectionPoint(27);
    try { v29.valueOf(); } catch (e) {}
FuzzerInjectionPoint(28);
    const v32 = v28["p"]("p");
FuzzerInjectionPoint(29);
    try { v32.valueOf(v28); } catch (e) {}
FuzzerInjectionPoint(30);
    class C34 {

    }
FuzzerInjectionPoint(32);
    const v37 = new BigInt64Array(128);
FuzzerInjectionPoint(33);
    const v38 = v37[7];
FuzzerInjectionPoint(34);
    function f39(a40, a41) {
FuzzerInjectionPoint(35);
        v38.toString();
FuzzerInjectionPoint(36);
    }
FuzzerInjectionPoint(37);
    try { f39(); } catch (e) {}
FuzzerInjectionPoint(38);
    let v44;
FuzzerInjectionPoint(39);
    try { v44 = v32.valueOf(); } catch (e) {}
FuzzerInjectionPoint(40);
    v44 >>> v44;
FuzzerInjectionPoint(41);
    const v50 = {

        get f() {
FuzzerInjectionPoint(43);
        },

        toString(a48, a49) {
FuzzerInjectionPoint(45);
        },

        a: -1377924912,

    };
FuzzerInjectionPoint(48);
    return f6;
FuzzerInjectionPoint(49);
}
FuzzerInjectionPoint(50);
const v51 = f6();
FuzzerInjectionPoint(51);
f6();
FuzzerInjectionPoint(52);
const v53 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(53);
function f54(a55, a56) {
FuzzerInjectionPoint(54);
    %OptimizeFunctionOnNextCall(v51);
FuzzerInjectionPoint(55);
    v51();
FuzzerInjectionPoint(56);
}
FuzzerInjectionPoint(57);
v53.toString = f54;
FuzzerInjectionPoint(58);
class C58 {

}
FuzzerInjectionPoint(60);
new C58();
FuzzerInjectionPoint(61);
class C60 extends Set {

    [v53] = v53;

}