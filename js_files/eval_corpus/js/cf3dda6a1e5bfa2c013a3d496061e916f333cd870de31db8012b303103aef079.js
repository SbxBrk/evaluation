
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Uint8ClampedArray(Uint8ClampedArray, Uint8ClampedArray);
FuzzerInjectionPoint(2);
const v3 = new Set(v1);
FuzzerInjectionPoint(3);
function f4() {
FuzzerInjectionPoint(4);
    try {
FuzzerInjectionPoint(5);
        v3.delete(v1);
FuzzerInjectionPoint(6);
    } catch(e6) {
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    let [v7] = v3;
FuzzerInjectionPoint(9);
    const v8 = v7 ?? v7;
FuzzerInjectionPoint(10);
    const v9 = v7 ?? v7;
FuzzerInjectionPoint(11);
    v9 ?? v9;
FuzzerInjectionPoint(12);
    const v11 = v9 ?? v9;
FuzzerInjectionPoint(13);
    v11 ?? v11;
FuzzerInjectionPoint(14);
    const v13 = v7 ?? v7;
FuzzerInjectionPoint(15);
    const v39 = {

        p(a15, a16) {
FuzzerInjectionPoint(17);
            const v17 = a15?.constructor;
FuzzerInjectionPoint(18);
            try { v17(v1); } catch (e) {}
FuzzerInjectionPoint(19);
            let v19;
FuzzerInjectionPoint(20);
            try { v19 = v17(); } catch (e) {}
FuzzerInjectionPoint(21);
            const v20 = v19?.constructor;
FuzzerInjectionPoint(22);
            try { v20(); } catch (e) {}
FuzzerInjectionPoint(23);
            const v22 = a16[0];
FuzzerInjectionPoint(24);
            const v23 = v22 ?? v22;
FuzzerInjectionPoint(25);
            const v24 = v22 ?? v22;
FuzzerInjectionPoint(26);
            v24 ?? v24;
FuzzerInjectionPoint(27);
            const v26 = v22 ?? v22;
FuzzerInjectionPoint(28);
            v26 ?? v26;
FuzzerInjectionPoint(29);
            const v28 = v26 ?? v26;
FuzzerInjectionPoint(30);
            v28 ?? v28;
FuzzerInjectionPoint(31);
            const v30 = v26 ?? v26;
FuzzerInjectionPoint(32);
            v30 ?? v30;
FuzzerInjectionPoint(33);
            v30 ?? v30;
FuzzerInjectionPoint(34);
            v30 ?? v30;
FuzzerInjectionPoint(35);
            let v34 = new WebAssembly.Global({ value: "f64", mutable: false }, 4.319357700079234e+307);
FuzzerInjectionPoint(36);
            let v35;
FuzzerInjectionPoint(37);
            try { v35 = v34.valueOf(v23, v7, v13, v19, f4); } catch (e) {}
FuzzerInjectionPoint(38);
            -v35;
FuzzerInjectionPoint(39);
            const v37 = v35--;
FuzzerInjectionPoint(40);
            return v37 === v37;
FuzzerInjectionPoint(41);
        },

    };
FuzzerInjectionPoint(43);
    let v40;
FuzzerInjectionPoint(44);
    try { v40 = v39.p(f4); } catch (e) {}
FuzzerInjectionPoint(45);
    let v41;
FuzzerInjectionPoint(46);
    try { v41 = v40.toLocaleString(v40, v3); } catch (e) {}
FuzzerInjectionPoint(47);
    try { v41.valueOf(v39); } catch (e) {}
FuzzerInjectionPoint(48);
    let v43;
FuzzerInjectionPoint(49);
    try { v43 = v40.type(); } catch (e) {}
FuzzerInjectionPoint(50);
    try { v40.valueOf(v11, f4, v43, v13, v8); } catch (e) {}
FuzzerInjectionPoint(51);
    v39["p"]("p", "p");
FuzzerInjectionPoint(52);
    return f4;
FuzzerInjectionPoint(53);
}
FuzzerInjectionPoint(54);
const v47 = f4();
FuzzerInjectionPoint(55);
f4();
FuzzerInjectionPoint(56);
const v49 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(57);
function f50(a51, a52) {
FuzzerInjectionPoint(58);
    %OptimizeFunctionOnNextCall(v47);
FuzzerInjectionPoint(59);
    v47();
FuzzerInjectionPoint(60);
}
FuzzerInjectionPoint(61);
v49.toString = f50;
FuzzerInjectionPoint(62);
class C54 extends Set {

    [v49] = v49;

}