
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Set();
FuzzerInjectionPoint(2);
function f2() {
FuzzerInjectionPoint(3);
    try {
FuzzerInjectionPoint(4);
        v1.delete(v1);
FuzzerInjectionPoint(5);
    } catch(e4) {
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    let [v5] = v1;
FuzzerInjectionPoint(8);
    const v6 = v5 ?? v5;
FuzzerInjectionPoint(9);
    const v25 = {

        p(a8, a9) {
FuzzerInjectionPoint(11);
            try { this(v6); } catch (e) {}
FuzzerInjectionPoint(12);
            const v11 = a8?.constructor;
FuzzerInjectionPoint(13);
            try { v11(); } catch (e) {}
FuzzerInjectionPoint(14);
            a9--;
FuzzerInjectionPoint(15);
            a8.e = a8;
FuzzerInjectionPoint(16);
            const v14 = a9[0];
FuzzerInjectionPoint(17);
            v14 ?? v14;
FuzzerInjectionPoint(18);
            const v16 = v14 ?? v14;
FuzzerInjectionPoint(19);
            v16 ?? v16;
FuzzerInjectionPoint(20);
            v16 ?? v16;
FuzzerInjectionPoint(21);
            const v19 = v14 ?? v14;
FuzzerInjectionPoint(22);
            v19 ?? v19;
FuzzerInjectionPoint(23);
            const v21 = v19 ?? v19;
FuzzerInjectionPoint(24);
            v21 ?? v21;
FuzzerInjectionPoint(25);
            let v23 = new WebAssembly.Global({ value: "f64", mutable: false }, 4.319357700079234e+307);
FuzzerInjectionPoint(26);
            try { v23.valueOf(); } catch (e) {}
FuzzerInjectionPoint(27);
            return v23;
FuzzerInjectionPoint(28);
        },

    };
FuzzerInjectionPoint(30);
    try { v25.p(v5, v6); } catch (e) {}
FuzzerInjectionPoint(31);
    let v27;
FuzzerInjectionPoint(32);
    try { v27 = v25.p(f2); } catch (e) {}
FuzzerInjectionPoint(33);
    let v28;
FuzzerInjectionPoint(34);
    try { v28 = v27.type(); } catch (e) {}
FuzzerInjectionPoint(35);
    try { v27.valueOf(v27, v27, v28, v28); } catch (e) {}
FuzzerInjectionPoint(36);
    try { v27.valueOf(); } catch (e) {}
FuzzerInjectionPoint(37);
    v25["p"]("p", "p");
FuzzerInjectionPoint(38);
    return f2;
FuzzerInjectionPoint(39);
}
FuzzerInjectionPoint(40);
f2();
FuzzerInjectionPoint(41);
const v34 = f2();
FuzzerInjectionPoint(42);
const v35 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(43);
function f36(a37, a38) {
FuzzerInjectionPoint(44);
    %OptimizeFunctionOnNextCall(v34);
FuzzerInjectionPoint(45);
    v34();
FuzzerInjectionPoint(46);
}
FuzzerInjectionPoint(47);
v35.toString = f36;
FuzzerInjectionPoint(48);
class C40 extends Set {

    [v35] = v35;

}