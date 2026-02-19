
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = 128 >>> 128;
FuzzerInjectionPoint(2);
const v2 = [53711,65536];
FuzzerInjectionPoint(3);
let v3 = [536870912,4];
FuzzerInjectionPoint(4);
v3--;
FuzzerInjectionPoint(5);
class C5 {

}
FuzzerInjectionPoint(7);
class C6 extends C5 {

}
FuzzerInjectionPoint(9);
const v8 = new Set();
FuzzerInjectionPoint(10);
function f9() {
FuzzerInjectionPoint(11);
    let [v10] = v8;
FuzzerInjectionPoint(12);
    v8.add();
FuzzerInjectionPoint(13);
    const v23 = {

        p(a13, a14) {
FuzzerInjectionPoint(15);
            a14[0];
FuzzerInjectionPoint(16);
            let v16 = new WebAssembly.Global({ value: "f64", mutable: false }, 4.319357700079234e+307);
FuzzerInjectionPoint(17);
            const v20 = {

                a: v1,

                __proto__: v2,

                o() {
FuzzerInjectionPoint(21);
                },

                set c(a19) {
FuzzerInjectionPoint(23);
                },

            };
FuzzerInjectionPoint(25);
            const t10 = {};
FuzzerInjectionPoint(26);
            t10.a = C5;
FuzzerInjectionPoint(27);
            const v22 = {};
FuzzerInjectionPoint(28);
            v22.a = C5;
FuzzerInjectionPoint(29);
            v22.a = C5;
FuzzerInjectionPoint(30);
        },

    };
FuzzerInjectionPoint(32);
    try { v23.p(); } catch (e) {}
FuzzerInjectionPoint(33);
    const v26 = v23["p"]("p", "p");
FuzzerInjectionPoint(34);
    try { v26.valueOf(); } catch (e) {}
FuzzerInjectionPoint(35);
    const v29 = {

        get f() {
FuzzerInjectionPoint(37);
        },

    };
FuzzerInjectionPoint(39);
    return f9;
FuzzerInjectionPoint(40);
}
FuzzerInjectionPoint(41);
const v30 = f9();
FuzzerInjectionPoint(42);
f9();
FuzzerInjectionPoint(43);
const v32 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(44);
function f33(a34, a35) {
FuzzerInjectionPoint(45);
    %OptimizeFunctionOnNextCall(v30);
FuzzerInjectionPoint(46);
    v30();
FuzzerInjectionPoint(47);
}
FuzzerInjectionPoint(48);
v32.toString = f33;
FuzzerInjectionPoint(49);
class C37 extends Set {

    [v32] = v32;

}