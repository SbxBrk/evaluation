
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
class C1 extends C0 {

}
FuzzerInjectionPoint(5);
let v2 = -4;
FuzzerInjectionPoint(6);
const v3 = ++v2;
FuzzerInjectionPoint(7);
const v5 = new Set();
FuzzerInjectionPoint(8);
function f6() {
FuzzerInjectionPoint(9);
    let [v7] = v5;
FuzzerInjectionPoint(10);
    delete C1[2642];
FuzzerInjectionPoint(11);
    try {
FuzzerInjectionPoint(12);
        v5.add();
FuzzerInjectionPoint(13);
    } catch(e10) {
FuzzerInjectionPoint(14);
    }
FuzzerInjectionPoint(15);
    const v20 = {

        p(a12, a13) {
FuzzerInjectionPoint(17);
            a13[0];
FuzzerInjectionPoint(18);
            let v15 = new WebAssembly.Global({ value: "f64", mutable: false }, 4.319357700079234e+307);
FuzzerInjectionPoint(19);
            const t2 = {};
FuzzerInjectionPoint(20);
            t2.d = v3;
FuzzerInjectionPoint(21);
            const t4 = {};
FuzzerInjectionPoint(22);
            t4.a = C0;
FuzzerInjectionPoint(23);
            const t6 = {};
FuzzerInjectionPoint(24);
            t6.a = C0;
FuzzerInjectionPoint(25);
            const t8 = {};
FuzzerInjectionPoint(26);
            t8.a = C0;
FuzzerInjectionPoint(27);
            return v15;
FuzzerInjectionPoint(28);
        },

    };
FuzzerInjectionPoint(30);
    let v21;
FuzzerInjectionPoint(31);
    try { v21 = v20.p(); } catch (e) {}
FuzzerInjectionPoint(32);
    const v23 = v20["p"]("p", "p");
FuzzerInjectionPoint(33);
    let v24;
FuzzerInjectionPoint(34);
    try { v24 = v23.valueOf(v23, v7, v21); } catch (e) {}
FuzzerInjectionPoint(35);
    v24 >>> v24;
FuzzerInjectionPoint(36);
    const v27 = {

        get f() {
FuzzerInjectionPoint(38);
            return v5;
FuzzerInjectionPoint(39);
        },

    };
FuzzerInjectionPoint(41);
    return f6;
FuzzerInjectionPoint(42);
}
FuzzerInjectionPoint(43);
const v28 = f6();
FuzzerInjectionPoint(44);
f6();
FuzzerInjectionPoint(45);
const v30 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(46);
function f31(a32, a33) {
FuzzerInjectionPoint(47);
    %OptimizeFunctionOnNextCall(v28);
FuzzerInjectionPoint(48);
    v28();
FuzzerInjectionPoint(49);
}
FuzzerInjectionPoint(50);
v30.toString = f31;
FuzzerInjectionPoint(51);
class C35 extends Set {

    [v30] = v30;

}