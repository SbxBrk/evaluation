
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C3 {

    b = 11;

    p(a5, a6) {
FuzzerInjectionPoint(4);
        let v7 = 10;
FuzzerInjectionPoint(5);
        for (; v7--;) {
FuzzerInjectionPoint(6);
            const t5 = "I";
FuzzerInjectionPoint(7);
            delete t5[9];
FuzzerInjectionPoint(8);
            ("255").normalize("NFKD");
FuzzerInjectionPoint(9);
        }
FuzzerInjectionPoint(10);
    }

}
FuzzerInjectionPoint(12);
const v13 = new C3();
FuzzerInjectionPoint(13);
const v14 = new C3();
FuzzerInjectionPoint(14);
function f23() {
FuzzerInjectionPoint(15);
    const v35 = {

        p(a25, a26) {
FuzzerInjectionPoint(17);
            let v27 = a26 ?? a26;
FuzzerInjectionPoint(18);
            try {
FuzzerInjectionPoint(19);
                v14.p(this, this, v14, "133");
FuzzerInjectionPoint(20);
            } catch(e29) {
FuzzerInjectionPoint(21);
            }
FuzzerInjectionPoint(22);
            v27--;
FuzzerInjectionPoint(23);
            this.d = this;
FuzzerInjectionPoint(24);
            let v31 = new WebAssembly.Global({ value: "f64", mutable: false }, 4.319357700079234e+307);
FuzzerInjectionPoint(25);
            try { v31.type(); } catch (e) {}
FuzzerInjectionPoint(26);
            let v33;
FuzzerInjectionPoint(27);
            try { v33 = v31.valueOf(); } catch (e) {}
FuzzerInjectionPoint(28);
            v33 - v33;
FuzzerInjectionPoint(29);
            return v31;
FuzzerInjectionPoint(30);
        },

    };
FuzzerInjectionPoint(32);
    try { v35.p(v35, v35); } catch (e) {}
FuzzerInjectionPoint(33);
    const t32 = "p";
FuzzerInjectionPoint(34);
    t32[0] = "p";
FuzzerInjectionPoint(35);
    const v38 = v35["p"]();
FuzzerInjectionPoint(36);
    let v39;
FuzzerInjectionPoint(37);
    try { v39 = v38.valueOf(); } catch (e) {}
FuzzerInjectionPoint(38);
    v39--;
FuzzerInjectionPoint(39);
    const v41 = v38.constructor;
FuzzerInjectionPoint(40);
    try { new v41(53302); } catch (e) {}
FuzzerInjectionPoint(41);
    try { new v41(2147483649); } catch (e) {}
FuzzerInjectionPoint(42);
    const v45 = {

        get f() {
FuzzerInjectionPoint(44);
        },

    };
FuzzerInjectionPoint(46);
    return f23;
FuzzerInjectionPoint(47);
}
FuzzerInjectionPoint(48);
const v46 = f23();
FuzzerInjectionPoint(49);
f23();
FuzzerInjectionPoint(50);
const v49 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(51);
const t50 = "133";
FuzzerInjectionPoint(52);
delete t50["133"];
FuzzerInjectionPoint(53);
v13.b += 6.9362981160541;
FuzzerInjectionPoint(54);
function f53(a54, a55) {
FuzzerInjectionPoint(55);
    %OptimizeFunctionOnNextCall(v46);
FuzzerInjectionPoint(56);
    v46();
FuzzerInjectionPoint(57);
}
FuzzerInjectionPoint(58);
v49.toString = f53;
FuzzerInjectionPoint(59);
class C57 extends Set {

    [v49] = v49;

}