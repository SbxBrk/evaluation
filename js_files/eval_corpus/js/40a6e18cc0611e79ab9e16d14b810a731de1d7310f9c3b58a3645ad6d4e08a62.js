
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
}
FuzzerInjectionPoint(3);
function F3(a5, a6) {
FuzzerInjectionPoint(4);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(5);
    this.b = a6;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
new F3(-29696n, -29696n);
FuzzerInjectionPoint(8);
new F3(-29696n, -256n);
FuzzerInjectionPoint(9);
[-2.0,-4.0];
FuzzerInjectionPoint(10);
const v10 = [-4.85752805694726,-2.0,-141127.99056111136,0.0];
FuzzerInjectionPoint(11);
class C14 {

    b = 11;

    p(a16, a17) {
FuzzerInjectionPoint(14);
        let v18 = 10;
FuzzerInjectionPoint(15);
        for (; v18--;) {
FuzzerInjectionPoint(16);
            const t15 = "I";
FuzzerInjectionPoint(17);
            delete t15[9];
FuzzerInjectionPoint(18);
            ("255").normalize();
FuzzerInjectionPoint(19);
        }
FuzzerInjectionPoint(20);
    }

}
FuzzerInjectionPoint(22);
const v23 = new C14(11, v10);
FuzzerInjectionPoint(23);
const v24 = new C14();
FuzzerInjectionPoint(24);
let v25 = -4;
FuzzerInjectionPoint(25);
function f26() {
FuzzerInjectionPoint(26);
    const v47 = {

        p(a28, a29) {
FuzzerInjectionPoint(28);
            try {
FuzzerInjectionPoint(29);
                v24.p(this, this, v24);
FuzzerInjectionPoint(30);
                const v31 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

                    0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

                    0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

                    0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

                    0x01, 0x00,

                ])));
FuzzerInjectionPoint(36);
                v31.exports;
FuzzerInjectionPoint(37);
                v31[3807] <<= "4294967296";
FuzzerInjectionPoint(38);
            } catch(e34) {
FuzzerInjectionPoint(39);
            }
FuzzerInjectionPoint(40);
            v25--;
FuzzerInjectionPoint(41);
            this.d = this;
FuzzerInjectionPoint(42);
            let v36 = new WebAssembly.Global({ value: "f64", mutable: false }, 4.319357700079234e+307);
FuzzerInjectionPoint(43);
            function f37(a38, a39) {
FuzzerInjectionPoint(44);
                return a39;
FuzzerInjectionPoint(45);
            }
FuzzerInjectionPoint(46);
            let v42 = this ?? this;
FuzzerInjectionPoint(47);
            const v43 = v42++;
FuzzerInjectionPoint(48);
            const v44 = {

                [this]: this,

                d: WeakSet,

                [WeakSet]: v24,

                e: Float32Array,

                c: v43,

                h: v24,

                f: f37,

            };
FuzzerInjectionPoint(57);
            try { v36.type(); } catch (e) {}
FuzzerInjectionPoint(58);
            try { v36.valueOf(); } catch (e) {}
FuzzerInjectionPoint(59);
            return v36;
FuzzerInjectionPoint(60);
        },

    };
FuzzerInjectionPoint(62);
    try { v47.p(v47, v47, f0); } catch (e) {}
FuzzerInjectionPoint(63);
    const v50 = v47["p"]();
FuzzerInjectionPoint(64);
    let v51;
FuzzerInjectionPoint(65);
    try { v51 = v50.valueOf(); } catch (e) {}
FuzzerInjectionPoint(66);
    v51++;
FuzzerInjectionPoint(67);
    const v53 = v50.NEGATIVE_INFINITY;
FuzzerInjectionPoint(68);
    try { new v53(v53, f26); } catch (e) {}
FuzzerInjectionPoint(69);
    const v56 = {

        get f() {
FuzzerInjectionPoint(71);
            return "I";
FuzzerInjectionPoint(72);
        },

    };
FuzzerInjectionPoint(74);
    return f26;
FuzzerInjectionPoint(75);
}
FuzzerInjectionPoint(76);
const v57 = f26();
FuzzerInjectionPoint(77);
f26();
FuzzerInjectionPoint(78);
const v60 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(79);
v23.b += 6.9362981160541;
FuzzerInjectionPoint(80);
function f61(a62, a63) {
FuzzerInjectionPoint(81);
    %OptimizeFunctionOnNextCall(v57);
FuzzerInjectionPoint(82);
    ("9007199254740992").normalize();
FuzzerInjectionPoint(83);
    function f67() {
FuzzerInjectionPoint(84);
        const v69 = { 3735770665: -663532.7850352083, [11]: 8 };
FuzzerInjectionPoint(85);
    }
FuzzerInjectionPoint(86);
    v57();
FuzzerInjectionPoint(87);
    return a62;
FuzzerInjectionPoint(88);
}
FuzzerInjectionPoint(89);
v60.toString = f61;
FuzzerInjectionPoint(90);
class C71 extends Set {

    [v60] = v60;

}