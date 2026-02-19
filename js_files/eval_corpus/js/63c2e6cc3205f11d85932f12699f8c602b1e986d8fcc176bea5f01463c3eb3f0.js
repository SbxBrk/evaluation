
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
("throw_no_fallback").length;
FuzzerInjectionPoint(2);
class C2 {

}
FuzzerInjectionPoint(4);
const v4 = new Set();
FuzzerInjectionPoint(5);
function f5() {
FuzzerInjectionPoint(6);
    try {
FuzzerInjectionPoint(7);
        v4.delete();
FuzzerInjectionPoint(8);
    } catch(e7) {
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    let [v8] = v4;
FuzzerInjectionPoint(11);
    const v24 = {

        p(a10, a11) {
FuzzerInjectionPoint(13);
            const v12 = a10?.constructor;
FuzzerInjectionPoint(14);
            try { v12(); } catch (e) {}
FuzzerInjectionPoint(15);
            a11--;
FuzzerInjectionPoint(16);
            const v15 = a11[0];
FuzzerInjectionPoint(17);
            v15 ?? v15;
FuzzerInjectionPoint(18);
            const v17 = v15 ?? v15;
FuzzerInjectionPoint(19);
            v17 ?? v17;
FuzzerInjectionPoint(20);
            const v19 = v15 ?? v15;
FuzzerInjectionPoint(21);
            v19 ?? v19;
FuzzerInjectionPoint(22);
            v19 ?? v19;
FuzzerInjectionPoint(23);
            let v22 = new WebAssembly.Global({ value: "f64", mutable: false }, 4.319357700079234e+307);
FuzzerInjectionPoint(24);
            try { v22.valueOf(); } catch (e) {}
FuzzerInjectionPoint(25);
            return v22;
FuzzerInjectionPoint(26);
        },

    };
FuzzerInjectionPoint(28);
    try { v24.propertyIsEnumerable(C2); } catch (e) {}
FuzzerInjectionPoint(29);
    let v26;
FuzzerInjectionPoint(30);
    try { v26 = v24.p(); } catch (e) {}
FuzzerInjectionPoint(31);
    const v27 = v26?.constructor;
FuzzerInjectionPoint(32);
    try { v27(); } catch (e) {}
FuzzerInjectionPoint(33);
    try { v26.valueOf(); } catch (e) {}
FuzzerInjectionPoint(34);
    const v31 = v24["p"]("p");
FuzzerInjectionPoint(35);
    try { v31.valueOf(v8, v4, Set); } catch (e) {}
FuzzerInjectionPoint(36);
    for (const v33 of "p") {
FuzzerInjectionPoint(37);
        g = v27;
FuzzerInjectionPoint(38);
    }
FuzzerInjectionPoint(39);
    let v35;
FuzzerInjectionPoint(40);
    try { v35 = v31.valueOf(); } catch (e) {}
FuzzerInjectionPoint(41);
    v35 >>> v35;
FuzzerInjectionPoint(42);
    const v38 = {

        get f() {
FuzzerInjectionPoint(44);
        },

    };
FuzzerInjectionPoint(46);
    return f5;
FuzzerInjectionPoint(47);
}
FuzzerInjectionPoint(48);
const v39 = f5();
FuzzerInjectionPoint(49);
f5();
FuzzerInjectionPoint(50);
const v41 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(51);
function f42(a43, a44) {
FuzzerInjectionPoint(52);
    %OptimizeFunctionOnNextCall(v39);
FuzzerInjectionPoint(53);
    v39();
FuzzerInjectionPoint(54);
}
FuzzerInjectionPoint(55);
v41.toString = f42;
FuzzerInjectionPoint(56);
class C46 extends Set {

    [v41] = v41;

}