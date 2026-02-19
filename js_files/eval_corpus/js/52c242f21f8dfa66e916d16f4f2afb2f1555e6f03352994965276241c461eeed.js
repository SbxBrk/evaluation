
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = 1073741824;
FuzzerInjectionPoint(2);
v0++;
FuzzerInjectionPoint(3);
const v3 = new Set();
FuzzerInjectionPoint(4);
function f4() {
FuzzerInjectionPoint(5);
    let [v5] = v3;
FuzzerInjectionPoint(6);
    const v21 = {

        p(a7, a8) {
FuzzerInjectionPoint(8);
            a8 + a8;
FuzzerInjectionPoint(9);
            const v10 = a7.constructor;
FuzzerInjectionPoint(10);
            v10.d = v10;
FuzzerInjectionPoint(11);
            v10();
FuzzerInjectionPoint(12);
            a8--;
FuzzerInjectionPoint(13);
            a7.e = a7;
FuzzerInjectionPoint(14);
            const v13 = a8[0];
FuzzerInjectionPoint(15);
            v13 ?? v13;
FuzzerInjectionPoint(16);
            const v15 = v13 ?? v13;
FuzzerInjectionPoint(17);
            const v16 = v15 ?? v15;
FuzzerInjectionPoint(18);
            v16 ?? v16;
FuzzerInjectionPoint(19);
            let v18 = new WebAssembly.Global({ value: "f64", mutable: false }, 4.319357700079234e+307);
FuzzerInjectionPoint(20);
            const v19 = v18.valueOf();
FuzzerInjectionPoint(21);
            v19 | v19;
FuzzerInjectionPoint(22);
            return v18;
FuzzerInjectionPoint(23);
        },

    };
FuzzerInjectionPoint(25);
    try { v21.p(v5, v21); } catch (e) {}
FuzzerInjectionPoint(26);
    let v23;
FuzzerInjectionPoint(27);
    try { v23 = v21.p(f4, v0); } catch (e) {}
FuzzerInjectionPoint(28);
    try { v23.valueOf(); } catch (e) {}
FuzzerInjectionPoint(29);
    v21["p"]("p", "p");
FuzzerInjectionPoint(30);
    const v28 = {

        get f() {
FuzzerInjectionPoint(32);
            return v23;
FuzzerInjectionPoint(33);
        },

    };
FuzzerInjectionPoint(35);
    return f4;
FuzzerInjectionPoint(36);
}
FuzzerInjectionPoint(37);
const v29 = f4();
FuzzerInjectionPoint(38);
f4();
FuzzerInjectionPoint(39);
const v31 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(40);
function f32(a33, a34) {
FuzzerInjectionPoint(41);
    %OptimizeFunctionOnNextCall(v29);
FuzzerInjectionPoint(42);
    v29();
FuzzerInjectionPoint(43);
}
FuzzerInjectionPoint(44);
v31.toString = f32;
FuzzerInjectionPoint(45);
class C36 extends Set {

    [v31] = v31;

}