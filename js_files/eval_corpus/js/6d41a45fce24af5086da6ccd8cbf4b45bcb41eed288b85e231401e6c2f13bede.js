
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Set();
FuzzerInjectionPoint(2);
function f3() {
FuzzerInjectionPoint(3);
    try {
FuzzerInjectionPoint(4);
        const v4 = v2.delete(f3);
FuzzerInjectionPoint(5);
        v4 && v4;
FuzzerInjectionPoint(6);
    } catch(e6) {
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    let [v7] = v2;
FuzzerInjectionPoint(9);
    v7 ?? v7;
FuzzerInjectionPoint(10);
    const v21 = {

        p(a10, a11) {
FuzzerInjectionPoint(12);
            a10.length;
FuzzerInjectionPoint(13);
            const v13 = this?.isPrototypeOf;
FuzzerInjectionPoint(14);
            try { v13(); } catch (e) {}
FuzzerInjectionPoint(15);
            const v15 = a10?.constructor;
FuzzerInjectionPoint(16);
            v15.g = v15;
FuzzerInjectionPoint(17);
            try { v15(); } catch (e) {}
FuzzerInjectionPoint(18);
            a11 >>> a11;
FuzzerInjectionPoint(19);
            const v18 = a11[0];
FuzzerInjectionPoint(20);
            v18 ?? v18;
FuzzerInjectionPoint(21);
            let v20 = new WebAssembly.Global({ value: "f64", mutable: false }, 4.319357700079234e+307);
FuzzerInjectionPoint(22);
            return v20;
FuzzerInjectionPoint(23);
        },

    };
FuzzerInjectionPoint(25);
    let v22;
FuzzerInjectionPoint(26);
    try { v22 = v21.p(f3, 1073741824); } catch (e) {}
FuzzerInjectionPoint(27);
    try { v22.type(); } catch (e) {}
FuzzerInjectionPoint(28);
    const v25 = v21["p"]("p", "p");
FuzzerInjectionPoint(29);
    try { v25.valueOf(); } catch (e) {}
FuzzerInjectionPoint(30);
    try { v25.valueOf(); } catch (e) {}
FuzzerInjectionPoint(31);
    const v28 = v25.dotAll;
FuzzerInjectionPoint(32);
    const v29 = v28 ?? v28;
FuzzerInjectionPoint(33);
    v29 ?? v29;
FuzzerInjectionPoint(34);
    const v32 = {

        get f() {
FuzzerInjectionPoint(36);
            return v2;
FuzzerInjectionPoint(37);
        },

    };
FuzzerInjectionPoint(39);
    const v33 = v32.f;
FuzzerInjectionPoint(40);
    try { v33.clear(); } catch (e) {}
FuzzerInjectionPoint(41);
    return f3;
FuzzerInjectionPoint(42);
}
FuzzerInjectionPoint(43);
const v35 = f3();
FuzzerInjectionPoint(44);
f3();
FuzzerInjectionPoint(45);
const v37 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(46);
function f38(a39, a40) {
FuzzerInjectionPoint(47);
    %OptimizeFunctionOnNextCall(v35);
FuzzerInjectionPoint(48);
    v35();
FuzzerInjectionPoint(49);
}
FuzzerInjectionPoint(50);
v37.toString = f38;
FuzzerInjectionPoint(51);
class C42 extends Set {

    [v37] = v37;

}