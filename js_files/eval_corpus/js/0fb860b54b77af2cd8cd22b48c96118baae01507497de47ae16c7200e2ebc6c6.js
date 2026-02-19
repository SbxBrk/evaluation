
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

    p(a2, a3) {
FuzzerInjectionPoint(3);
        let v4 = 10;
FuzzerInjectionPoint(4);
        for (let i = 0; i < 5; i++) {
FuzzerInjectionPoint(5);
            v4--;
FuzzerInjectionPoint(6);
            class C7 {

                [4294967295n];

            }
FuzzerInjectionPoint(9);
            const v9 = {

                valueOf() {
FuzzerInjectionPoint(11);
                    return v4;
FuzzerInjectionPoint(12);
                },

            };
FuzzerInjectionPoint(14);
        }
FuzzerInjectionPoint(15);
    }

}
FuzzerInjectionPoint(17);
const v10 = new C0();
FuzzerInjectionPoint(18);
function f11() {
FuzzerInjectionPoint(19);
    const v19 = {

        p(a13, a14) {
FuzzerInjectionPoint(21);
            try {
FuzzerInjectionPoint(22);
                v10.p();
FuzzerInjectionPoint(23);
            } catch(e16) {
FuzzerInjectionPoint(24);
            }
FuzzerInjectionPoint(25);
            this.d = this;
FuzzerInjectionPoint(26);
            let v17 = new WebAssembly.Global({ value: "f64", mutable: false }, 4.319357700079234e+307);
FuzzerInjectionPoint(27);
            try { v17.type(); } catch (e) {}
FuzzerInjectionPoint(28);
        },

    };
FuzzerInjectionPoint(30);
    try { v19.p(); } catch (e) {}
FuzzerInjectionPoint(31);
    const v22 = v19["p"]();
FuzzerInjectionPoint(32);
    const v25 = {

        get f() {
FuzzerInjectionPoint(34);
            const v24 = { value: v22 };
FuzzerInjectionPoint(35);
            return v22;
FuzzerInjectionPoint(36);
        },

    };
FuzzerInjectionPoint(38);
    return f11;
FuzzerInjectionPoint(39);
}
FuzzerInjectionPoint(40);
const v26 = f11();
FuzzerInjectionPoint(41);
f11();
FuzzerInjectionPoint(42);
const v29 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(43);
function f30(a31, a32) {
FuzzerInjectionPoint(44);
    %OptimizeFunctionOnNextCall(v26);
FuzzerInjectionPoint(45);
    v26();
FuzzerInjectionPoint(46);
    return a32;
FuzzerInjectionPoint(47);
}
FuzzerInjectionPoint(48);
v29.toString = f30;
FuzzerInjectionPoint(49);
class C34 extends Set {

    [v29] = v29;

}