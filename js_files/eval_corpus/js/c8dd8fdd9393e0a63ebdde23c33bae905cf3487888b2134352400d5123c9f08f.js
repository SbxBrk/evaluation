
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    this.a = -3;
FuzzerInjectionPoint(4);
    this.c = -3;
FuzzerInjectionPoint(5);
    this.h = -3;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
const v3 = new F0();
FuzzerInjectionPoint(8);
const v4 = new F0();
FuzzerInjectionPoint(9);
const v5 = new F0();
FuzzerInjectionPoint(10);
const v6 = [-63906,512,9007199254740991,5,2147483647,-6,255,-9,1024];
FuzzerInjectionPoint(11);
([65536,127,-9610,3,-2147483647,-11,1,1073741824,-289283118])[2];
FuzzerInjectionPoint(12);
const v9 = [-15,-9007199254740991,-16667,1000,-26348];
FuzzerInjectionPoint(13);
try { v9.copyWithin(v5, v4); } catch (e) {}
FuzzerInjectionPoint(14);
try { v9.flat(); } catch (e) {}
FuzzerInjectionPoint(15);
function f12(a13, a14, a15) {
FuzzerInjectionPoint(16);
    try { a14.slice(f12, v6); } catch (e) {}
FuzzerInjectionPoint(17);
    const v17 = a13.a;
FuzzerInjectionPoint(18);
    v17 & v17;
FuzzerInjectionPoint(19);
    a15.a = a15;
FuzzerInjectionPoint(20);
    const v23 = {

        4272297614: a14,

        get f() {
FuzzerInjectionPoint(23);
            this.g = this;
FuzzerInjectionPoint(24);
            let v20 = new WebAssembly.Global({ value: "f32", mutable: true }, 779.9411);
FuzzerInjectionPoint(25);
            try {
FuzzerInjectionPoint(26);
                super.o(this, v5, v5);
FuzzerInjectionPoint(27);
            } catch(e22) {
FuzzerInjectionPoint(28);
            }
FuzzerInjectionPoint(29);
            return a14;
FuzzerInjectionPoint(30);
        },

        __proto__: v4,

        h: a14,

    };
FuzzerInjectionPoint(34);
    v23.f = v23;
FuzzerInjectionPoint(35);
    return v23;
FuzzerInjectionPoint(36);
}
FuzzerInjectionPoint(37);
f12(v4, v9, v5);
FuzzerInjectionPoint(38);
f12(v3, v6, v3);
FuzzerInjectionPoint(39);
const v26 = f12(v3, v6, v5);
FuzzerInjectionPoint(40);
2 - 2;
FuzzerInjectionPoint(41);
10 + 10;
FuzzerInjectionPoint(42);
function f32() {
FuzzerInjectionPoint(43);
    const v39 = {

        set g(a37) {
FuzzerInjectionPoint(45);
            a37 >= -949.6340751926214;
FuzzerInjectionPoint(46);
        },

        g: -949.6340751926214,

        3018884297: -949.6340751926214,

        d: "symbol",

        b: 2.0,

    };
FuzzerInjectionPoint(52);
    return v39;
FuzzerInjectionPoint(53);
}
FuzzerInjectionPoint(54);
f32.caller = f32;
FuzzerInjectionPoint(55);
f32();
FuzzerInjectionPoint(56);
const v41 = f32();
FuzzerInjectionPoint(57);
v41[3018884297] = v41;
FuzzerInjectionPoint(58);
const v42 = f32();
FuzzerInjectionPoint(59);
function f43(a44) {
FuzzerInjectionPoint(60);
    a44[3018884297] = a44;
FuzzerInjectionPoint(61);
    a44[3018884297] = a44;
FuzzerInjectionPoint(62);
}
FuzzerInjectionPoint(63);
f43.d = f43;
FuzzerInjectionPoint(64);
const v45 = f43(v42);
FuzzerInjectionPoint(65);
v45 ?? v45;
FuzzerInjectionPoint(66);
const v47 = f43(v41);
FuzzerInjectionPoint(67);
const v48 = v47 ?? v47;
FuzzerInjectionPoint(68);
v48 ?? v48;
FuzzerInjectionPoint(69);
Uint16Array.name = Uint16Array;
FuzzerInjectionPoint(70);
const v51 = new Uint16Array();
FuzzerInjectionPoint(71);
let v52;
FuzzerInjectionPoint(72);
try { v52 = v51.at(v26); } catch (e) {}
FuzzerInjectionPoint(73);
82 === 82;
FuzzerInjectionPoint(74);
new Float32Array(f32);
FuzzerInjectionPoint(75);
function f57() {
FuzzerInjectionPoint(76);
    function f59() {
FuzzerInjectionPoint(77);
    }
FuzzerInjectionPoint(78);
    f59.name;
FuzzerInjectionPoint(79);
    const v61 = [f59];
FuzzerInjectionPoint(80);
    class C62 {

        set a(a64) {
FuzzerInjectionPoint(82);
            Math.clz32();
FuzzerInjectionPoint(83);
            (57661).entries;
FuzzerInjectionPoint(84);
            v42 ^ a64;
FuzzerInjectionPoint(85);
            const v72 = 16 % 16;
FuzzerInjectionPoint(86);
            Uint8ClampedArray <= Float64Array;
FuzzerInjectionPoint(87);
            "copyWithin" - -25511625;
FuzzerInjectionPoint(88);
            (57661).entries;
FuzzerInjectionPoint(89);
            v72.expm1();
FuzzerInjectionPoint(90);
        }

        g = v61;

    }
FuzzerInjectionPoint(93);
    C62.name = C62;
FuzzerInjectionPoint(94);
    const v83 = new C62();
FuzzerInjectionPoint(95);
    const v85 = new WeakMap();
FuzzerInjectionPoint(96);
    try { v85.delete(v52); } catch (e) {}
FuzzerInjectionPoint(97);
    function f87(a88, a89, a90) {
FuzzerInjectionPoint(98);
        const v91 = a89?.constructor;
FuzzerInjectionPoint(99);
        try { new v91(); } catch (e) {}
FuzzerInjectionPoint(100);
        a88.name;
FuzzerInjectionPoint(101);
        a89.g = a89;
FuzzerInjectionPoint(102);
        const v100 = {

            toString(a95, a96) {
FuzzerInjectionPoint(104);
            },

            valueOf(a98, a99) {
FuzzerInjectionPoint(106);
            },

        };
FuzzerInjectionPoint(108);
    }
FuzzerInjectionPoint(109);
    f87.name[2];
FuzzerInjectionPoint(110);
    const v103 = f87(C62, v83, v85);
FuzzerInjectionPoint(111);
    v103 ?? v103;
FuzzerInjectionPoint(112);
    new Int8Array(5);
FuzzerInjectionPoint(113);
    5 - 5;
FuzzerInjectionPoint(114);
    new Int8Array(5);
FuzzerInjectionPoint(115);
    new Float64Array();
FuzzerInjectionPoint(116);
    ([4,129,4294967295,127,536870888,65537,-34973,-2147483648,-58606,-2147483647])[9];
FuzzerInjectionPoint(117);
    [-16787,-1098236850];
FuzzerInjectionPoint(118);
    [1073741824,36407,-29042,-10,-39735];
FuzzerInjectionPoint(119);
    function F119(a121, a122) {
FuzzerInjectionPoint(120);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(121);
        const v123 = this?.forEach;
FuzzerInjectionPoint(122);
        try { new v123(C62); } catch (e) {}
FuzzerInjectionPoint(123);
        a121 ?? a121;
FuzzerInjectionPoint(124);
        a122 ?? a122;
FuzzerInjectionPoint(125);
        const v127 = a122 ?? a122;
FuzzerInjectionPoint(126);
        v127 ?? v127;
FuzzerInjectionPoint(127);
        this.f = this;
FuzzerInjectionPoint(128);
        this.f = a121;
FuzzerInjectionPoint(129);
        this.g = a121;
FuzzerInjectionPoint(130);
    }
FuzzerInjectionPoint(131);
    F119.prototype = F119;
FuzzerInjectionPoint(132);
    new F119();
FuzzerInjectionPoint(133);
    const v130 = new C62();
FuzzerInjectionPoint(134);
    v130.e = v130;
FuzzerInjectionPoint(135);
    v130.g = v130;
FuzzerInjectionPoint(136);
    const v131 = new F119();
FuzzerInjectionPoint(137);
    try { v131.toString(); } catch (e) {}
FuzzerInjectionPoint(138);
    v131.g = v131;
FuzzerInjectionPoint(139);
    -207.33561035990272 | -207.33561035990272;
FuzzerInjectionPoint(140);
    ~-207.33561035990272;
FuzzerInjectionPoint(141);
    const v136 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

        0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

        0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

        0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

        0x01, 0x00,

    ])));
FuzzerInjectionPoint(147);
    gc();
FuzzerInjectionPoint(148);
    const v142 = {

        [Uint16Array](a140, a141) {
FuzzerInjectionPoint(150);
        },

    };
FuzzerInjectionPoint(152);
    v142.c = v142;
FuzzerInjectionPoint(153);
    v142.c = v142;
FuzzerInjectionPoint(154);
}
FuzzerInjectionPoint(155);
try { new f57(); } catch (e) {}
FuzzerInjectionPoint(156);
const v144 = f57();
FuzzerInjectionPoint(157);
v144 ?? v144;
FuzzerInjectionPoint(158);
const v146 = v144 ?? v144;
FuzzerInjectionPoint(159);
v146 ?? v146;
FuzzerInjectionPoint(160);
const v148 = {};