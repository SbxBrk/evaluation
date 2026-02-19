
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-4674,-9007199254740991,172512626,4096,-268435456,9,128,49929];
FuzzerInjectionPoint(2);
const v1 = [-5.665204741479819,-361937.2248606356,-6.039942080257212,-2.2250738585072014e-308,5.11558419492054,0.2995264743660023,-8.165619812394745];
FuzzerInjectionPoint(3);
let v3 = 6.9362981160541;
FuzzerInjectionPoint(4);
v3--;
FuzzerInjectionPoint(5);
class C5 {

    p(a7, a8) {
FuzzerInjectionPoint(7);
        const v9 = v1?.constructor;
FuzzerInjectionPoint(8);
        try { new v9(); } catch (e) {}
FuzzerInjectionPoint(9);
        let v11 = 10;
FuzzerInjectionPoint(10);
        for (;

            (() => {
FuzzerInjectionPoint(12);
                const v12 = v11--;
FuzzerInjectionPoint(13);
                -v12;
FuzzerInjectionPoint(14);
                return v12;
FuzzerInjectionPoint(15);
            })();

            ) {
FuzzerInjectionPoint(17);
            BigInt64Array.g = BigInt64Array;
FuzzerInjectionPoint(18);
            new BigInt64Array(5);
FuzzerInjectionPoint(19);
            Uint8Array.g = Uint8Array;
FuzzerInjectionPoint(20);
            new Uint8Array(1000);
FuzzerInjectionPoint(21);
            new Float64Array(51);
FuzzerInjectionPoint(22);
            const t21 = "I";
FuzzerInjectionPoint(23);
            delete t21[9];
FuzzerInjectionPoint(24);
            const v26 = ("255").normalize("NFKD");
FuzzerInjectionPoint(25);
            v26[1] = v26;
FuzzerInjectionPoint(26);
        }
FuzzerInjectionPoint(27);
    }

}
FuzzerInjectionPoint(29);
const v27 = new C5();
FuzzerInjectionPoint(30);
const v28 = new C5();
FuzzerInjectionPoint(31);
function f33() {
FuzzerInjectionPoint(32);
    const v46 = {

        p(a35, a36) {
FuzzerInjectionPoint(34);
            a36 ?? a35;
FuzzerInjectionPoint(35);
            try {
FuzzerInjectionPoint(36);
                const v38 = v28.p(this, this, v28, "133");
FuzzerInjectionPoint(37);
                v38 ?? v38;
FuzzerInjectionPoint(38);
            } catch(e40) {
FuzzerInjectionPoint(39);
            }
FuzzerInjectionPoint(40);
            a36--;
FuzzerInjectionPoint(41);
            this.d = this;
FuzzerInjectionPoint(42);
            let v42 = new WebAssembly.Global({ value: "f64", mutable: false }, 4.319357700079234e+307);
FuzzerInjectionPoint(43);
            try { v3.type(); } catch (e) {}
FuzzerInjectionPoint(44);
            let v44;
FuzzerInjectionPoint(45);
            try { v44 = v42.valueOf(); } catch (e) {}
FuzzerInjectionPoint(46);
            return v44 - v44;
FuzzerInjectionPoint(47);
        },

    };
FuzzerInjectionPoint(49);
    try { v46.p(v0, v27); } catch (e) {}
FuzzerInjectionPoint(50);
    try { v46.p(v46, v46); } catch (e) {}
FuzzerInjectionPoint(51);
    const t50 = "p";
FuzzerInjectionPoint(52);
    t50[0] = "p";
FuzzerInjectionPoint(53);
    const v50 = v46["p"]();
FuzzerInjectionPoint(54);
    let v51;
FuzzerInjectionPoint(55);
    try { v51 = v50.valueOf(); } catch (e) {}
FuzzerInjectionPoint(56);
    v51++;
FuzzerInjectionPoint(57);
    v51--;
FuzzerInjectionPoint(58);
    const v54 = v50.constructor;
FuzzerInjectionPoint(59);
    new v54("match");
FuzzerInjectionPoint(60);
    let v56;
FuzzerInjectionPoint(61);
    try { v56 = new v54(); } catch (e) {}
FuzzerInjectionPoint(62);
    try { v56.toString("p"); } catch (e) {}
FuzzerInjectionPoint(63);
    v54();
FuzzerInjectionPoint(64);
    const v63 = {

        get f() {
FuzzerInjectionPoint(66);
            const v62 = {

                value: v54,

                [Symbol]() {
FuzzerInjectionPoint(69);
                    return v51;
FuzzerInjectionPoint(70);
                },

            };
FuzzerInjectionPoint(72);
        },

        268435440: v46,

        ..."X5Y",

        f: "undefined",

    };
FuzzerInjectionPoint(77);
    return f33;
FuzzerInjectionPoint(78);
}
FuzzerInjectionPoint(79);
const v64 = f33();
FuzzerInjectionPoint(80);
f33();
FuzzerInjectionPoint(81);
const v67 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(82);
function f68(a69, a70) {
FuzzerInjectionPoint(83);
    %OptimizeFunctionOnNextCall(v64);
FuzzerInjectionPoint(84);
    v64();
FuzzerInjectionPoint(85);
}
FuzzerInjectionPoint(86);
v67.toString = f68;
FuzzerInjectionPoint(87);
class C72 extends Set {

    [v67] = v67;

}