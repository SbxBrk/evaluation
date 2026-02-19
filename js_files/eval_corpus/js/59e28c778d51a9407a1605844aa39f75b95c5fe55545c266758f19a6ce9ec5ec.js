
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Float32Array();
FuzzerInjectionPoint(2);
class C4 {

    p(a6, a7) {
FuzzerInjectionPoint(4);
        let v8 = 10;
FuzzerInjectionPoint(5);
        for (; v8--;) {
FuzzerInjectionPoint(6);
            const t5 = "I";
FuzzerInjectionPoint(7);
            delete t5[9];
FuzzerInjectionPoint(8);
            try { ("255").charAt(v2); } catch (e) {}
FuzzerInjectionPoint(9);
        }
FuzzerInjectionPoint(10);
        class C13 {

        }
FuzzerInjectionPoint(12);
        [];
FuzzerInjectionPoint(13);
        Float32Array(113);
FuzzerInjectionPoint(14);
    }

}
FuzzerInjectionPoint(16);
const v17 = new C4();
FuzzerInjectionPoint(17);
let v18 = -4;
FuzzerInjectionPoint(18);
function f19() {
FuzzerInjectionPoint(19);
    const v33 = {

        set h(a21) {
FuzzerInjectionPoint(21);
        },

        maxByteLength: 512,

        p(a23, a24) {
FuzzerInjectionPoint(24);
            a23?.propertyIsEnumerable;
FuzzerInjectionPoint(25);
            try {
FuzzerInjectionPoint(26);
                v17.p(this, this, v17);
FuzzerInjectionPoint(27);
            } catch(e27) {
FuzzerInjectionPoint(28);
            }
FuzzerInjectionPoint(29);
            v18--;
FuzzerInjectionPoint(30);
            this.d = this;
FuzzerInjectionPoint(31);
            let v29 = new WebAssembly.Global({ value: "f64", mutable: false }, 4.319357700079234e+307);
FuzzerInjectionPoint(32);
            try { v29.type(); } catch (e) {}
FuzzerInjectionPoint(33);
            let v31;
FuzzerInjectionPoint(34);
            try { v31 = v29.valueOf(); } catch (e) {}
FuzzerInjectionPoint(35);
            v31 * v31;
FuzzerInjectionPoint(36);
            return v29;
FuzzerInjectionPoint(37);
        },

    };
FuzzerInjectionPoint(39);
    function f34() {
FuzzerInjectionPoint(40);
        Math ?? Math;
FuzzerInjectionPoint(41);
    }
FuzzerInjectionPoint(42);
    f34();
FuzzerInjectionPoint(43);
    f34();
FuzzerInjectionPoint(44);
    const t41 = "p";
FuzzerInjectionPoint(45);
    t41[0] = "p";
FuzzerInjectionPoint(46);
    const v40 = v33["p"]();
FuzzerInjectionPoint(47);
    try { v40.valueOf(); } catch (e) {}
FuzzerInjectionPoint(48);
    const v42 = v40.constructor;
FuzzerInjectionPoint(49);
    const v43 = [];
FuzzerInjectionPoint(50);
    try { v43.map(); } catch (e) {}
FuzzerInjectionPoint(51);
    let v45;
FuzzerInjectionPoint(52);
    try { v45 = v42(); } catch (e) {}
FuzzerInjectionPoint(53);
    v45 ?? v45;
FuzzerInjectionPoint(54);
    const v48 = {

        get f() {
FuzzerInjectionPoint(56);
        },

    };
FuzzerInjectionPoint(58);
    return f19;
FuzzerInjectionPoint(59);
}
FuzzerInjectionPoint(60);
const v49 = f19();
FuzzerInjectionPoint(61);
v49.apply();
FuzzerInjectionPoint(62);
const v52 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(63);
function f53(a54, a55) {
FuzzerInjectionPoint(64);
    %OptimizeFunctionOnNextCall(v49);
FuzzerInjectionPoint(65);
    v49();
FuzzerInjectionPoint(66);
}
FuzzerInjectionPoint(67);
v52.toString = f53;
FuzzerInjectionPoint(68);
class C57 extends Set {

    [v52] = v52;

}