
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    this.f = -13;
FuzzerInjectionPoint(4);
    for (let v3 = 0; v3 < 32; v3++) {
FuzzerInjectionPoint(5);
        this["p" + v3] = v3;
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
const v6 = new F0();
FuzzerInjectionPoint(9);
const v7 = new F0();
FuzzerInjectionPoint(10);
const v8 = new F0();
FuzzerInjectionPoint(11);
v8.p12;
FuzzerInjectionPoint(12);
const v12 = Symbol.iterator;
FuzzerInjectionPoint(13);
const v21 = {

    [v12]() {
FuzzerInjectionPoint(15);
        let v14 = 10;
FuzzerInjectionPoint(16);
        const v20 = {

            next() {
FuzzerInjectionPoint(18);
                v14--;
FuzzerInjectionPoint(19);
                const v18 = v14 == 0;
FuzzerInjectionPoint(20);
                return { done: v18, value: v14 };
FuzzerInjectionPoint(21);
            },

        };
FuzzerInjectionPoint(23);
        return v20;
FuzzerInjectionPoint(24);
    },

};
FuzzerInjectionPoint(26);
const t25 = "repeat";
FuzzerInjectionPoint(27);
t25[5] = "repeat";
FuzzerInjectionPoint(28);
try { ("b").indexOf("-31112"); } catch (e) {}
FuzzerInjectionPoint(29);
"b" == "b";
FuzzerInjectionPoint(30);
class C26 extends F0 {

    toString(a28, a29, a30, a31) {
FuzzerInjectionPoint(32);
        return a29["trimRight"]();
FuzzerInjectionPoint(33);
        const v34 = %WasmStruct();
FuzzerInjectionPoint(34);
        return a31;
FuzzerInjectionPoint(35);
    }

    set a(a36) {
FuzzerInjectionPoint(37);
        try { v8.setDate(a36, this, v8); } catch (e) {}
FuzzerInjectionPoint(38);
        Math.min(-2147483647);
FuzzerInjectionPoint(39);
        +this;
FuzzerInjectionPoint(40);
        Math.exp(0.18256613103450625 << -2147483647);
FuzzerInjectionPoint(41);
        v8 && this;
FuzzerInjectionPoint(42);
        [0.9053795502487071,-6.060207321345543,1.0,-5.0,0.16104719821206104,-1e-15,9.247318372724884];
FuzzerInjectionPoint(43);
        [2.220446049250313e-16,1000000.0,-1000.0,2.6140124653788064];
FuzzerInjectionPoint(44);
        [-1000.0];
FuzzerInjectionPoint(45);
        ("-31112").length;
FuzzerInjectionPoint(46);
    }

}
FuzzerInjectionPoint(48);
C26.h = C26;
FuzzerInjectionPoint(49);
const v50 = new C26();
FuzzerInjectionPoint(50);
v50.b = v50;
FuzzerInjectionPoint(51);
const v51 = new C26();
FuzzerInjectionPoint(52);
v51.p25 = v51;
FuzzerInjectionPoint(53);
delete v6[157];
FuzzerInjectionPoint(54);
function F53(a55, a56) {
FuzzerInjectionPoint(55);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(56);
    const v57 = this?.constructor;
FuzzerInjectionPoint(57);
    try { new v57("b", "b"); } catch (e) {}
FuzzerInjectionPoint(58);
    this.g = a56;
FuzzerInjectionPoint(59);
    this.e = a56;
FuzzerInjectionPoint(60);
}
FuzzerInjectionPoint(61);
new F53("b", F53);
FuzzerInjectionPoint(62);
const v60 = new F53("repeat", F0);
FuzzerInjectionPoint(63);
v60.b = v60;
FuzzerInjectionPoint(64);
const v61 = new F53("repeat", v6);
FuzzerInjectionPoint(65);
v61.g = v61;
FuzzerInjectionPoint(66);
const v62 = new C26();
FuzzerInjectionPoint(67);
v62.p9;
FuzzerInjectionPoint(68);
v62.b = v12;
FuzzerInjectionPoint(69);
function f64(a65, a66, a67) {
FuzzerInjectionPoint(70);
    a66.p24;
FuzzerInjectionPoint(71);
    try { a67.includes(f64); } catch (e) {}
FuzzerInjectionPoint(72);
    a66.b = a66;
FuzzerInjectionPoint(73);
    a66.b = a66;
FuzzerInjectionPoint(74);
    let v70;
FuzzerInjectionPoint(75);
    try { v70 = a67.valueOf(); } catch (e) {}
FuzzerInjectionPoint(76);
    try { v70.substring("b", v70); } catch (e) {}
FuzzerInjectionPoint(77);
    const v74 = {

        a: a66,

        g: v8,

        c: v51,

        f: v51,

        ..."-31112",

        get e() {
FuzzerInjectionPoint(84);
            return F0;
FuzzerInjectionPoint(85);
        },

        e: "-31112",

        d: a66,

        b: v7,

        h: a67,

        __proto__: v6,

    };
FuzzerInjectionPoint(92);
    v74.d = v74;
FuzzerInjectionPoint(93);
    return v74;
FuzzerInjectionPoint(94);
}
FuzzerInjectionPoint(95);
const v82 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

    0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x17,

    0x03, 0x60, 0x03, 0x6F, 0x6F, 0x6F, 0x01, 0x6F, 0x60, 0x02,

    0x7E, 0x7D, 0x00, 0x60, 0x07, 0x7F, 0x7F, 0x7D, 0x7C, 0x7C,

    0x7F, 0x7F, 0x00, 0x02, 0x18, 0x01, 0x07, 0x69, 0x6D, 0x70,

    0x6F, 0x72, 0x74, 0x73, 0x0C, 0x69, 0x6D, 0x70, 0x6F, 0x72,

    0x74, 0x5F, 0x30, 0x5F, 0x76, 0x36, 0x34, 0x00, 0x00, 0x03,

    0x01, 0x00, 0x04, 0x0A, 0x03, 0x70, 0x00, 0x0A, 0x70, 0x00,

    0x0A, 0x70, 0x00, 0x0A, 0x05, 0x03, 0x01, 0x00, 0x09, 0x0D,

    0x05, 0x02, 0x00, 0x01, 0x00, 0x02, 0x06, 0x01, 0x00, 0x07,

    0x13, 0x03, 0x03, 0x77, 0x74, 0x30, 0x01, 0x00, 0x03, 0x77,

    0x74, 0x31, 0x01, 0x01, 0x03, 0x77, 0x74, 0x32, 0x01, 0x02,

    0x09, 0x25, 0x03, 0x02, 0x00, 0x41, 0x00, 0x0B, 0x00, 0x05,

    0x00, 0x00, 0x00, 0x00, 0x00, 0x02, 0x01, 0x41, 0x00, 0x0B,

    0x00, 0x05, 0x00, 0x00, 0x00, 0x00, 0x00, 0x02, 0x02, 0x41,

    0x00, 0x0B, 0x00, 0x05, 0x00, 0x00, 0x00, 0x00, 0x00, 0x0A,

    0x01, 0x00,

])),

{ imports: {

    import_0_v64: f64,

} });
FuzzerInjectionPoint(116);
v82.exports;
FuzzerInjectionPoint(117);
f64("repeat", v50, "-31112");
FuzzerInjectionPoint(118);
f64("-31112", v7, "repeat");
FuzzerInjectionPoint(119);
const v86 = f64("b", v62, "-31112");
FuzzerInjectionPoint(120);
v86[2] = v86;
FuzzerInjectionPoint(121);
class C87 {

    1662560204;

}
FuzzerInjectionPoint(124);
const v88 = C87.length;
FuzzerInjectionPoint(125);
v88 + v88;
FuzzerInjectionPoint(126);
const v90 = new C87();
FuzzerInjectionPoint(127);
v90[1662560204] = v90;
FuzzerInjectionPoint(128);
Object.defineProperty(v90, 256, { configurable: true, get: Date });