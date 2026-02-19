
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

    p(a3, a4) {
FuzzerInjectionPoint(3);
        let v5 = 10;
FuzzerInjectionPoint(4);
        for (let i = 0; i < 5; i++) {
FuzzerInjectionPoint(5);
            const v6 = v5--;
FuzzerInjectionPoint(6);
            new BigInt64Array();
FuzzerInjectionPoint(7);
            const v10 = new Uint8Array(C1, C1, v6);
FuzzerInjectionPoint(8);
            class C12 {

                [4294967295n];

            }
FuzzerInjectionPoint(11);
            new Float64Array(v10, v5, C1);
FuzzerInjectionPoint(12);
            const t11 = "I";
FuzzerInjectionPoint(13);
            delete t11[9];
FuzzerInjectionPoint(14);
            ("255").normalize();
FuzzerInjectionPoint(15);
        }
FuzzerInjectionPoint(16);
    }

}
FuzzerInjectionPoint(18);
const v18 = new C1();
FuzzerInjectionPoint(19);
function f19() {
FuzzerInjectionPoint(20);
    const v28 = {

        p(a21, a22) {
FuzzerInjectionPoint(22);
            try {
FuzzerInjectionPoint(23);
                v18.p();
FuzzerInjectionPoint(24);
            } catch(e24) {
FuzzerInjectionPoint(25);
            }
FuzzerInjectionPoint(26);
            this.d = this;
FuzzerInjectionPoint(27);
            let v25 = new WebAssembly.Global({ value: "f64", mutable: false }, 4.319357700079234e+307);
FuzzerInjectionPoint(28);
            try { v25.type(); } catch (e) {}
FuzzerInjectionPoint(29);
            v25 - v25;
FuzzerInjectionPoint(30);
            return v25;
FuzzerInjectionPoint(31);
        },

    };
FuzzerInjectionPoint(33);
    try { v28.p(v28, v28, v28); } catch (e) {}
FuzzerInjectionPoint(34);
    const v31 = v28["p"]();
FuzzerInjectionPoint(35);
    let v32;
FuzzerInjectionPoint(36);
    try { v32 = v31.valueOf(); } catch (e) {}
FuzzerInjectionPoint(37);
    const v33 = v32--;
FuzzerInjectionPoint(38);
    try { v31(v33); } catch (e) {}
FuzzerInjectionPoint(39);
    try { v31(); } catch (e) {}
FuzzerInjectionPoint(40);
    const v38 = {

        get f() {
FuzzerInjectionPoint(42);
            return { value: v33 };
FuzzerInjectionPoint(43);
        },

    };
FuzzerInjectionPoint(45);
    return f19;
FuzzerInjectionPoint(46);
}
FuzzerInjectionPoint(47);
const v39 = f19();
FuzzerInjectionPoint(48);
f19();
FuzzerInjectionPoint(49);
const v42 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(50);
function f43(a44, a45) {
FuzzerInjectionPoint(51);
    %OptimizeFunctionOnNextCall(v39);
FuzzerInjectionPoint(52);
    v39();
FuzzerInjectionPoint(53);
}
FuzzerInjectionPoint(54);
v42.toString = f43;
FuzzerInjectionPoint(55);
class C47 extends Set {

    [v42] = v42;

}