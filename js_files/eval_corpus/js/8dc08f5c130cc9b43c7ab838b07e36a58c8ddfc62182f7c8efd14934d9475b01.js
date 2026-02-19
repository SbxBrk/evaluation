
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Set();
FuzzerInjectionPoint(2);
function f3() {
FuzzerInjectionPoint(3);
    try {
FuzzerInjectionPoint(4);
        v2.delete();
FuzzerInjectionPoint(5);
    } catch(e5) {
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    let [v6] = v2;
FuzzerInjectionPoint(8);
    v6 ?? v6;
FuzzerInjectionPoint(9);
    v6 ?? v6;
FuzzerInjectionPoint(10);
    const v26 = {

        p(a10, a11) {
FuzzerInjectionPoint(12);
            a10.name;
FuzzerInjectionPoint(13);
            const v13 = a10.constructor;
FuzzerInjectionPoint(14);
            try { v13(); } catch (e) {}
FuzzerInjectionPoint(15);
            a11--;
FuzzerInjectionPoint(16);
            a10.e = a10;
FuzzerInjectionPoint(17);
            const v16 = a11[0];
FuzzerInjectionPoint(18);
            v16 ?? v16;
FuzzerInjectionPoint(19);
            const v18 = v16 ?? v16;
FuzzerInjectionPoint(20);
            v18 ?? v18;
FuzzerInjectionPoint(21);
            const v20 = v16 ?? v16;
FuzzerInjectionPoint(22);
            const v21 = v20 ?? v20;
FuzzerInjectionPoint(23);
            let v22 = new WebAssembly.Global({ value: "f64", mutable: false }, 4.319357700079234e+307);
FuzzerInjectionPoint(24);
            try { v22(f3, v21, v13); } catch (e) {}
FuzzerInjectionPoint(25);
            let v24;
FuzzerInjectionPoint(26);
            try { v24 = v22.valueOf(); } catch (e) {}
FuzzerInjectionPoint(27);
            v24 >= v24;
FuzzerInjectionPoint(28);
            return v22;
FuzzerInjectionPoint(29);
        },

    };
FuzzerInjectionPoint(31);
    try { v26.p(v2, v2); } catch (e) {}
FuzzerInjectionPoint(32);
    let v28;
FuzzerInjectionPoint(33);
    try { v28 = v26.p(f3, 1073741824); } catch (e) {}
FuzzerInjectionPoint(34);
    try { v28.valueOf(); } catch (e) {}
FuzzerInjectionPoint(35);
    const v31 = v26["p"]("p", "p");
FuzzerInjectionPoint(36);
    try { v31.valueOf(v26); } catch (e) {}
FuzzerInjectionPoint(37);
    let v33;
FuzzerInjectionPoint(38);
    try { v33 = v31.valueOf(); } catch (e) {}
FuzzerInjectionPoint(39);
    v33 / v33;
FuzzerInjectionPoint(40);
    v31.dotAll;
FuzzerInjectionPoint(41);
    const v37 = {

        get f() {
FuzzerInjectionPoint(43);
        },

    };
FuzzerInjectionPoint(45);
    return f3;
FuzzerInjectionPoint(46);
}
FuzzerInjectionPoint(47);
const v38 = f3();
FuzzerInjectionPoint(48);
f3();
FuzzerInjectionPoint(49);
const v40 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(50);
function f41(a42, a43) {
FuzzerInjectionPoint(51);
    %OptimizeFunctionOnNextCall(v38);
FuzzerInjectionPoint(52);
    v38();
FuzzerInjectionPoint(53);
}
FuzzerInjectionPoint(54);
v40.toString = f41;
FuzzerInjectionPoint(55);
class C45 extends Set {

    [v40] = v40;

}