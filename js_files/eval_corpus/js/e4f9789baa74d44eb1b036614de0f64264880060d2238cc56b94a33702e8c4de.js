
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
            ("255").normalize();
FuzzerInjectionPoint(9);
        }
FuzzerInjectionPoint(10);
    }

}
FuzzerInjectionPoint(12);
const v12 = new C3();
FuzzerInjectionPoint(13);
const v13 = new C3();
FuzzerInjectionPoint(14);
let v14 = -4;
FuzzerInjectionPoint(15);
function f15() {
FuzzerInjectionPoint(16);
    const v26 = {

        p(a17, a18) {
FuzzerInjectionPoint(18);
            try {
FuzzerInjectionPoint(19);
                v13.p(this, this, v13);
FuzzerInjectionPoint(20);
            } catch(e20) {
FuzzerInjectionPoint(21);
            }
FuzzerInjectionPoint(22);
            v14--;
FuzzerInjectionPoint(23);
            this.d = this;
FuzzerInjectionPoint(24);
            let v22 = new WebAssembly.Global({ value: "f64", mutable: false }, 4.319357700079234e+307);
FuzzerInjectionPoint(25);
            try { v22.type(); } catch (e) {}
FuzzerInjectionPoint(26);
            let v24;
FuzzerInjectionPoint(27);
            try { v24 = v22.valueOf(); } catch (e) {}
FuzzerInjectionPoint(28);
            v24 - v24;
FuzzerInjectionPoint(29);
            return v22;
FuzzerInjectionPoint(30);
        },

    };
FuzzerInjectionPoint(32);
    try { v26.p(v26, v26); } catch (e) {}
FuzzerInjectionPoint(33);
    const t32 = "p";
FuzzerInjectionPoint(34);
    t32[0] = "p";
FuzzerInjectionPoint(35);
    const v29 = v26["p"]();
FuzzerInjectionPoint(36);
    let v30;
FuzzerInjectionPoint(37);
    try { v30 = v29.valueOf(); } catch (e) {}
FuzzerInjectionPoint(38);
    v30--;
FuzzerInjectionPoint(39);
    const v32 = v29.constructor;
FuzzerInjectionPoint(40);
    try { new v32(v32, f15); } catch (e) {}
FuzzerInjectionPoint(41);
    const v35 = {

        get f() {
FuzzerInjectionPoint(43);
            return "I";
FuzzerInjectionPoint(44);
        },

    };
FuzzerInjectionPoint(46);
    return f15;
FuzzerInjectionPoint(47);
}
FuzzerInjectionPoint(48);
const v36 = f15();
FuzzerInjectionPoint(49);
f15();
FuzzerInjectionPoint(50);
const v39 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(51);
v12.b += 6.9362981160541;
FuzzerInjectionPoint(52);
function f40(a41, a42) {
FuzzerInjectionPoint(53);
    %OptimizeFunctionOnNextCall(v36);
FuzzerInjectionPoint(54);
    v36();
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