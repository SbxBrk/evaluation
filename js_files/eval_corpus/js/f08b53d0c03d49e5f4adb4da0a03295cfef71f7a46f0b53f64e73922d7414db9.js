
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v12 = {

        get h() {
FuzzerInjectionPoint(4);
            const v9 = new ArrayBuffer(129, { maxByteLength: 268435456 });
FuzzerInjectionPoint(5);
            new Int16Array(v9);
FuzzerInjectionPoint(6);
            return this;
FuzzerInjectionPoint(7);
        },

    };
FuzzerInjectionPoint(9);
    Object.defineProperty(v12, "valueOf", { writable: true, value: f0 });
FuzzerInjectionPoint(10);
    return v12;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
const v13 = f0();
FuzzerInjectionPoint(13);
const v14 = f0();
FuzzerInjectionPoint(14);
const v15 = f0();
FuzzerInjectionPoint(15);
const v19 = [1467424883,f0,v15,1467424883];
FuzzerInjectionPoint(16);
v14[10] = v19;
FuzzerInjectionPoint(17);
("string").normalize("NFKD");
FuzzerInjectionPoint(18);
("NFKD").padEnd(v13, 1467424883, ...v19, -4294967296);
FuzzerInjectionPoint(19);
[[-4294967296,v19,v15,-4294967296,v15]];
FuzzerInjectionPoint(20);
class C32 {

    b = 11;

    p(a34, a35) {
FuzzerInjectionPoint(23);
        let v36 = 10;
FuzzerInjectionPoint(24);
        for (; v36--;) {
FuzzerInjectionPoint(25);
            const t24 = "I";
FuzzerInjectionPoint(26);
            delete t24[9];
FuzzerInjectionPoint(27);
            ("255").normalize();
FuzzerInjectionPoint(28);
        }
FuzzerInjectionPoint(29);
    }

}
FuzzerInjectionPoint(31);
new C32();
FuzzerInjectionPoint(32);
const v42 = new C32();
FuzzerInjectionPoint(33);
let v43 = -4;
FuzzerInjectionPoint(34);
function f44() {
FuzzerInjectionPoint(35);
    const v55 = {

        p(a46, a47) {
FuzzerInjectionPoint(37);
            try {
FuzzerInjectionPoint(38);
                v42.p(this, this, v42);
FuzzerInjectionPoint(39);
            } catch(e49) {
FuzzerInjectionPoint(40);
            }
FuzzerInjectionPoint(41);
            v43--;
FuzzerInjectionPoint(42);
            this.d = this;
FuzzerInjectionPoint(43);
            let v51 = new WebAssembly.Global({ value: "f64", mutable: false }, 4.319357700079234e+307);
FuzzerInjectionPoint(44);
            try { v51.type(); } catch (e) {}
FuzzerInjectionPoint(45);
            let v53;
FuzzerInjectionPoint(46);
            try { v53 = v51.valueOf(); } catch (e) {}
FuzzerInjectionPoint(47);
            v53 - v53;
FuzzerInjectionPoint(48);
            return v51;
FuzzerInjectionPoint(49);
        },

    };
FuzzerInjectionPoint(51);
    try { v55.p(v55, v55); } catch (e) {}
FuzzerInjectionPoint(52);
    const v58 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

        0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

        0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

        0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

        0x01, 0x00,

    ])));
FuzzerInjectionPoint(58);
    const v59 = v55["p"]();
FuzzerInjectionPoint(59);
    v59.valueOf = f0;
FuzzerInjectionPoint(60);
    let v60;
FuzzerInjectionPoint(61);
    try { v60 = v59.valueOf(); } catch (e) {}
FuzzerInjectionPoint(62);
    v60--;
FuzzerInjectionPoint(63);
    const v62 = v59.constructor;
FuzzerInjectionPoint(64);
    Object.defineProperty(v62, "value", { configurable: true, enumerable: true, value: v59 });
FuzzerInjectionPoint(65);
    try { new v62(v62, f44); } catch (e) {}
FuzzerInjectionPoint(66);
    const v67 = {

        get f() {
FuzzerInjectionPoint(68);
            try {
FuzzerInjectionPoint(69);
                f0();
FuzzerInjectionPoint(70);
            } catch(e66) {
FuzzerInjectionPoint(71);
            }
FuzzerInjectionPoint(72);
        },

    };
FuzzerInjectionPoint(74);
    return f44;
FuzzerInjectionPoint(75);
}
FuzzerInjectionPoint(76);
f44();
FuzzerInjectionPoint(77);
const v70 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(78);
function f71() {
FuzzerInjectionPoint(79);
    gc({});
FuzzerInjectionPoint(80);
    const v75 = {};
FuzzerInjectionPoint(81);
}
FuzzerInjectionPoint(82);
v70[Symbol.toPrimitive] = f71;
FuzzerInjectionPoint(83);
function f78(a79, a80) {
FuzzerInjectionPoint(84);
}
FuzzerInjectionPoint(85);
v70.toString = f78;
FuzzerInjectionPoint(86);
class C81 extends Set {

    [v70] = v70;

}