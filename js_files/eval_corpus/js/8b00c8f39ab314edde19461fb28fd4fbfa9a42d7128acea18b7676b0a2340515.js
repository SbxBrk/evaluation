
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
const v2 = new Set();
FuzzerInjectionPoint(4);
function f3() {
FuzzerInjectionPoint(5);
    try {
FuzzerInjectionPoint(6);
        v2.delete();
FuzzerInjectionPoint(7);
    } catch(e5) {
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    let [v6] = v2;
FuzzerInjectionPoint(10);
    const v23 = {

        p(a8, a9) {
FuzzerInjectionPoint(12);
            a9 * a9;
FuzzerInjectionPoint(13);
            const v11 = a8?.constructor;
FuzzerInjectionPoint(14);
            try { new v11(); } catch (e) {}
FuzzerInjectionPoint(15);
            a9--;
FuzzerInjectionPoint(16);
            const v14 = a9[0];
FuzzerInjectionPoint(17);
            v14 ?? v14;
FuzzerInjectionPoint(18);
            const v16 = v14 ?? v14;
FuzzerInjectionPoint(19);
            v16 ?? v16;
FuzzerInjectionPoint(20);
            const v18 = v14 ?? v14;
FuzzerInjectionPoint(21);
            v18 ?? v18;
FuzzerInjectionPoint(22);
            v18 ?? v18;
FuzzerInjectionPoint(23);
            let v21 = new WebAssembly.Global({ value: "f64", mutable: false }, 4.319357700079234e+307);
FuzzerInjectionPoint(24);
            try { v21.valueOf(); } catch (e) {}
FuzzerInjectionPoint(25);
            return v21;
FuzzerInjectionPoint(26);
        },

    };
FuzzerInjectionPoint(28);
    let v24;
FuzzerInjectionPoint(29);
    try { v24 = v23.propertyIsEnumerable(C0); } catch (e) {}
FuzzerInjectionPoint(30);
    let v25;
FuzzerInjectionPoint(31);
    try { v25 = v23.p(f3); } catch (e) {}
FuzzerInjectionPoint(32);
    const v26 = v25?.constructor;
FuzzerInjectionPoint(33);
    try { v26(v23); } catch (e) {}
FuzzerInjectionPoint(34);
    try { v25.valueOf(); } catch (e) {}
FuzzerInjectionPoint(35);
    const v30 = v23["p"]("p", "p");
FuzzerInjectionPoint(36);
    let v31;
FuzzerInjectionPoint(37);
    try { v31 = v30.valueOf(v6, v2, Set, v24, C0); } catch (e) {}
FuzzerInjectionPoint(38);
    v31 > v31;
FuzzerInjectionPoint(39);
    let v33;
FuzzerInjectionPoint(40);
    try { v33 = v30.valueOf(); } catch (e) {}
FuzzerInjectionPoint(41);
    v33 >>> v33;
FuzzerInjectionPoint(42);
    const v36 = {

        get f() {
FuzzerInjectionPoint(44);
        },

    };
FuzzerInjectionPoint(46);
    v36.a = v36;
FuzzerInjectionPoint(47);
    return f3;
FuzzerInjectionPoint(48);
}
FuzzerInjectionPoint(49);
const v37 = f3();
FuzzerInjectionPoint(50);
f3();
FuzzerInjectionPoint(51);
const v39 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(52);
function f40(a41, a42) {
FuzzerInjectionPoint(53);
    %OptimizeFunctionOnNextCall(v37);
FuzzerInjectionPoint(54);
    v37();
FuzzerInjectionPoint(55);
    return a41;
FuzzerInjectionPoint(56);
}
FuzzerInjectionPoint(57);
v39.toString = f40;
FuzzerInjectionPoint(58);
class C44 extends Set {

    [v39] = v39;

}