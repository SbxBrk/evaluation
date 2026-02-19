
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    const v4 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

        0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x0C,

        0x01, 0x60, 0x08, 0x7E, 0x7E, 0x7F, 0x7E, 0x7C, 0x7E, 0x7E,

        0x7C, 0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01,

        0x00, 0x0D, 0x03, 0x01, 0x00, 0x00, 0x06, 0x01, 0x00, 0x07,

        0x01, 0x00, 0x09, 0x01, 0x00, 0x0A, 0x01, 0x00,

    ])));
FuzzerInjectionPoint(10);
    try { this(); } catch (e) {}
FuzzerInjectionPoint(11);
    function f6() {
FuzzerInjectionPoint(12);
        return f6;
FuzzerInjectionPoint(13);
    }
FuzzerInjectionPoint(14);
    this.d = 1000;
FuzzerInjectionPoint(15);
    this.a = 1000;
FuzzerInjectionPoint(16);
    F0 && F0;
FuzzerInjectionPoint(17);
    class C8 {

    }
FuzzerInjectionPoint(19);
    const v9 = new C8();
FuzzerInjectionPoint(20);
    v9.__proto__ = C8;
FuzzerInjectionPoint(21);
}
FuzzerInjectionPoint(22);
new F0();
FuzzerInjectionPoint(23);
new F0();
FuzzerInjectionPoint(24);
function f12() {
FuzzerInjectionPoint(25);
    return {};
FuzzerInjectionPoint(26);
}
FuzzerInjectionPoint(27);
const v14 = f12();
FuzzerInjectionPoint(28);
for (const v17 in "toTimeString") {
FuzzerInjectionPoint(29);
    function F18(a20, a21, a22) {
FuzzerInjectionPoint(30);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(31);
        const v23 = this?.__defineGetter__;
FuzzerInjectionPoint(32);
        try { new v23(v14, F18); } catch (e) {}
FuzzerInjectionPoint(33);
        ~a21;
FuzzerInjectionPoint(34);
        this.f = v17;
FuzzerInjectionPoint(35);
    }
FuzzerInjectionPoint(36);
    let v26;
FuzzerInjectionPoint(37);
    try { v26 = new F18(v14, v14); } catch (e) {}
FuzzerInjectionPoint(38);
    new F18();
FuzzerInjectionPoint(39);
    new F18(v17, v26, F18);
FuzzerInjectionPoint(40);
    new F18("undefined");
FuzzerInjectionPoint(41);
}
FuzzerInjectionPoint(42);
new F0();
FuzzerInjectionPoint(43);
const v32 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

    0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

    0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

    0x06, 0x0A, 0x01, 0x7E, 0x01, 0x42, 0x80, 0x80, 0x80, 0x80,

    0x08, 0x0B, 0x07, 0x07, 0x01, 0x03, 0x77, 0x67, 0x30, 0x03,

    0x00, 0x09, 0x01, 0x00, 0x0A, 0x01, 0x00,

])));
FuzzerInjectionPoint(50);
v32[v14] = [1073741824,-1616649372];
FuzzerInjectionPoint(51);
new Uint8Array(236);
FuzzerInjectionPoint(52);
const v40 = new Uint32Array(3127);
FuzzerInjectionPoint(53);
function f41() {
FuzzerInjectionPoint(54);
    return v40;
FuzzerInjectionPoint(55);
}
FuzzerInjectionPoint(56);
f41();
FuzzerInjectionPoint(57);
new Float32Array(255);
FuzzerInjectionPoint(58);
new Uint8Array(5);
FuzzerInjectionPoint(59);
const t68 = "-8";
FuzzerInjectionPoint(60);
t68[1] = "-8";
FuzzerInjectionPoint(61);
(4294967296).toFixed();
FuzzerInjectionPoint(62);
function f53(a54, a55, a56) {
FuzzerInjectionPoint(63);
    a54 ?? a54;
FuzzerInjectionPoint(64);
    const v61 = {

        [a54](a59, a60) {
FuzzerInjectionPoint(66);
        },

        f: a55,

    };
FuzzerInjectionPoint(69);
}
FuzzerInjectionPoint(70);
f53(f53(), f53, f53);
FuzzerInjectionPoint(71);
new Uint8Array(255);
FuzzerInjectionPoint(72);
Int16Array.prototype;
FuzzerInjectionPoint(73);
const v70 = new Uint16Array(9);
FuzzerInjectionPoint(74);
v70.includes(-28, v70);