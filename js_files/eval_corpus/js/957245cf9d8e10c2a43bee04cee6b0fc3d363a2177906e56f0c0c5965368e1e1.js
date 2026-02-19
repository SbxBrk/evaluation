
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C3 {

    toString(a5) {
FuzzerInjectionPoint(3);
        try { a5(11); } catch (e) {}
FuzzerInjectionPoint(4);
        const v7 = %WasmArray();
FuzzerInjectionPoint(5);
        return 11;
FuzzerInjectionPoint(6);
    }

    b = 11;

    #b = 6.9362981160541;

    p(a9, a10) {
FuzzerInjectionPoint(10);
        let v11 = 10;
FuzzerInjectionPoint(11);
        for (; v11--;) {
FuzzerInjectionPoint(12);
            new BigInt64Array(5);
FuzzerInjectionPoint(13);
            new Uint8Array(1000);
FuzzerInjectionPoint(14);
            new Float64Array(51);
FuzzerInjectionPoint(15);
            const t14 = "I";
FuzzerInjectionPoint(16);
            delete t14[9];
FuzzerInjectionPoint(17);
            ("255").normalize("NFKD");
FuzzerInjectionPoint(18);
        }
FuzzerInjectionPoint(19);
    }

}
FuzzerInjectionPoint(21);
new C3();
FuzzerInjectionPoint(22);
const v27 = new C3();
FuzzerInjectionPoint(23);
const v28 = new C3();
FuzzerInjectionPoint(24);
function f39() {
FuzzerInjectionPoint(25);
    const v51 = {

        p(a41, a42) {
FuzzerInjectionPoint(27);
            let v43 = a42 ?? a42;
FuzzerInjectionPoint(28);
            try {
FuzzerInjectionPoint(29);
                v28.p(this, this, v28, "133");
FuzzerInjectionPoint(30);
            } catch(e45) {
FuzzerInjectionPoint(31);
            }
FuzzerInjectionPoint(32);
            v43--;
FuzzerInjectionPoint(33);
            this.d = this;
FuzzerInjectionPoint(34);
            let v47 = new WebAssembly.Global({ value: "f64", mutable: false }, 4.319357700079234e+307);
FuzzerInjectionPoint(35);
            try { v47.type(); } catch (e) {}
FuzzerInjectionPoint(36);
            let v49;
FuzzerInjectionPoint(37);
            try { v49 = v47.valueOf(); } catch (e) {}
FuzzerInjectionPoint(38);
            v49 - v49;
FuzzerInjectionPoint(39);
            return v47;
FuzzerInjectionPoint(40);
        },

    };
FuzzerInjectionPoint(42);
    try { v51.p(v51, v51); } catch (e) {}
FuzzerInjectionPoint(43);
    const t42 = "p";
FuzzerInjectionPoint(44);
    t42[0] = "p";
FuzzerInjectionPoint(45);
    const v54 = v51["p"]();
FuzzerInjectionPoint(46);
    let v55;
FuzzerInjectionPoint(47);
    try { v55 = v54.valueOf(); } catch (e) {}
FuzzerInjectionPoint(48);
    const v56 = v55--;
FuzzerInjectionPoint(49);
    const v57 = v54.constructor;
FuzzerInjectionPoint(50);
    try { new v57(); } catch (e) {}
FuzzerInjectionPoint(51);
    try { v57(); } catch (e) {}
FuzzerInjectionPoint(52);
    const v65 = {

        get f() {
FuzzerInjectionPoint(54);
            %VerifyType("match");
FuzzerInjectionPoint(55);
            const v62 = Symbol.dispose;
FuzzerInjectionPoint(56);
            const v64 = {

                value: v56,

                [v62]() {
FuzzerInjectionPoint(59);
                    return v55;
FuzzerInjectionPoint(60);
                },

            };
FuzzerInjectionPoint(62);
        },

        268435440: v51,

        ..."X5Y",

        f: "undefined",

    };
FuzzerInjectionPoint(67);
    return f39;
FuzzerInjectionPoint(68);
}
FuzzerInjectionPoint(69);
const v66 = f39();
FuzzerInjectionPoint(70);
f39();
FuzzerInjectionPoint(71);
const v69 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(72);
let v70;
FuzzerInjectionPoint(73);
try { v70 = v27.p(53302, 2147483649); } catch (e) {}
FuzzerInjectionPoint(74);
const t73 = "133";
FuzzerInjectionPoint(75);
delete t73["133"];
FuzzerInjectionPoint(76);
try { new v66(..."undefined", -4, ..."I", v70, ...1073741823); } catch (e) {}
FuzzerInjectionPoint(77);
v27.b += 6.9362981160541;
FuzzerInjectionPoint(78);
function f75(a76, a77) {
FuzzerInjectionPoint(79);
    %OptimizeFunctionOnNextCall(v66);
FuzzerInjectionPoint(80);
    v66();
FuzzerInjectionPoint(81);
}
FuzzerInjectionPoint(82);
v69.toString = f75;
FuzzerInjectionPoint(83);
class C79 extends Set {

    [v69] = v69;

}