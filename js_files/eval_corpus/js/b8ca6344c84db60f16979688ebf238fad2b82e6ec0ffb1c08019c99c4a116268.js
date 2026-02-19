
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    let v2 = 4096;
FuzzerInjectionPoint(3);
    let v3 = 1000000000000.0;
FuzzerInjectionPoint(4);
    const v7 = {

        ["tHS"]: "tHS",

        __proto__: "tHS",

        a: "tHS",

        e: "tHS",

        set b(a5) {
FuzzerInjectionPoint(10);
            try { a5(...this, this, this, a5); } catch (e) {}
FuzzerInjectionPoint(11);
            v2 |= v2;
FuzzerInjectionPoint(12);
            v3 = a5;
FuzzerInjectionPoint(13);
        },

        h: v3,

        f: v2,

        c: "tHS",

        d: "tHS",

    };
FuzzerInjectionPoint(19);
    return v7;
FuzzerInjectionPoint(20);
}
FuzzerInjectionPoint(21);
const v8 = f0();
FuzzerInjectionPoint(22);
const v9 = f0();
FuzzerInjectionPoint(23);
f0();
FuzzerInjectionPoint(24);
const v14 = [v9,f0,f0,v8];
FuzzerInjectionPoint(25);
[v9,v9,v9];
FuzzerInjectionPoint(26);
const v16 = [v14,v8,v9];
FuzzerInjectionPoint(27);
function f17() {
FuzzerInjectionPoint(28);
    return v16;
FuzzerInjectionPoint(29);
}
FuzzerInjectionPoint(30);
new Date();
FuzzerInjectionPoint(31);
const v20 = [4,129,4294967295,127,536870888,65537,-34973,-2147483648,-58606,-2147483647];
FuzzerInjectionPoint(32);
const v21 = [-16787,-1098236850];
FuzzerInjectionPoint(33);
const v22 = [1073741824,36407,-29042,-10,-39735];
FuzzerInjectionPoint(34);
function F23(a25, a26) {
FuzzerInjectionPoint(35);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(36);
    this.f = a25;
FuzzerInjectionPoint(37);
    this.g = a25;
FuzzerInjectionPoint(38);
}
FuzzerInjectionPoint(39);
new F23(v21, v20);
FuzzerInjectionPoint(40);
new F23(v20, v20);
FuzzerInjectionPoint(41);
const v29 = new F23(v20, v20);
FuzzerInjectionPoint(42);
class C35 {

    [10000];

    static #c = -39829;

    h;

    static #valueOf(a37) {
FuzzerInjectionPoint(47);
        this.b ??= -39829;
FuzzerInjectionPoint(48);
        this[22] = 10000;
FuzzerInjectionPoint(49);
        this.b >>= a37;
FuzzerInjectionPoint(50);
        try {
FuzzerInjectionPoint(51);
            this.#c;
FuzzerInjectionPoint(52);
        } catch(e39) {
FuzzerInjectionPoint(53);
        }
FuzzerInjectionPoint(54);
        return v14;
FuzzerInjectionPoint(55);
    }

}
FuzzerInjectionPoint(57);
C35.name = C35;
FuzzerInjectionPoint(58);
const v40 = new C35();
FuzzerInjectionPoint(59);
v40[10000] = v40;
FuzzerInjectionPoint(60);
new C35();
FuzzerInjectionPoint(61);
new C35();
FuzzerInjectionPoint(62);
1n ^ 1n;
FuzzerInjectionPoint(63);
-65537n + -65537n;
FuzzerInjectionPoint(64);
function f51() {
FuzzerInjectionPoint(65);
    function f52() {
FuzzerInjectionPoint(66);
        const v55 = [25981,4294967295,6,-7711,-2147483649,4];
FuzzerInjectionPoint(67);
        const v56 = [2,13,4,-6431,16,-1053085365,64,9007199254740991];
FuzzerInjectionPoint(68);
        let v57 = [-829559078,10,7,1073741824,3,10038,3,-1333253819];
FuzzerInjectionPoint(69);
        const v58 = [16,-15,268435441,-10,0];
FuzzerInjectionPoint(70);
        function F59(a61, a62) {
FuzzerInjectionPoint(71);
            if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(72);
            this.c = a62;
FuzzerInjectionPoint(73);
            v40.e = v57;
FuzzerInjectionPoint(74);
        }
FuzzerInjectionPoint(75);
        new F59(v56, 4);
FuzzerInjectionPoint(76);
        let v64 = new F59(v55, -4294967297);
FuzzerInjectionPoint(77);
        ({"length":v57,...v64} = v58);
FuzzerInjectionPoint(78);
        class C65 extends F59 {

            7;

        }
FuzzerInjectionPoint(81);
        new C65();
FuzzerInjectionPoint(82);
        class C67 {

            static n(a69) {
FuzzerInjectionPoint(84);
            }

        }
FuzzerInjectionPoint(86);
        Math.atanh([-23800,C67]);
FuzzerInjectionPoint(87);
        Math.log10();
FuzzerInjectionPoint(88);
        Math.random();
FuzzerInjectionPoint(89);
        Math.sinh(1);
FuzzerInjectionPoint(90);
        new C65();
FuzzerInjectionPoint(91);
        new C65();
FuzzerInjectionPoint(92);
    }
FuzzerInjectionPoint(93);
    function f80(a81, a82, a83) {
FuzzerInjectionPoint(94);
    }
FuzzerInjectionPoint(95);
    f80.caller = f80;
FuzzerInjectionPoint(96);
    const v86 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

        0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x0C,

        0x02, 0x60, 0x03, 0x6F, 0x6F, 0x6F, 0x01, 0x6F, 0x60, 0x00,

        0x01, 0x6F, 0x02, 0x2F, 0x02, 0x07, 0x69, 0x6D, 0x70, 0x6F,

        0x72, 0x74, 0x73, 0x0C, 0x69, 0x6D, 0x70, 0x6F, 0x72, 0x74,

        0x5F, 0x30, 0x5F, 0x76, 0x38, 0x30, 0x00, 0x00, 0x07, 0x69,

        0x6D, 0x70, 0x6F, 0x72, 0x74, 0x73, 0x0C, 0x69, 0x6D, 0x70,

        0x6F, 0x72, 0x74, 0x5F, 0x31, 0x5F, 0x76, 0x35, 0x32, 0x00,

        0x01, 0x03, 0x01, 0x00, 0x04, 0x04, 0x01, 0x70, 0x00, 0x0A,

        0x05, 0x06, 0x01, 0x05, 0x01, 0xD0, 0xC0, 0x0F, 0x06, 0x01,

        0x00, 0x07, 0x07, 0x01, 0x03, 0x77, 0x74, 0x30, 0x01, 0x00,

        0x09, 0x0D, 0x01, 0x02, 0x00, 0x41, 0x00, 0x0B, 0x00, 0x05,

        0x00, 0x00, 0x01, 0x01, 0x00, 0x0A, 0x01, 0x00,

    ])),

    { imports: {

        import_0_v80: f80,

        import_1_v52: f52,

    } });
FuzzerInjectionPoint(114);
    let v87 = -1024;
FuzzerInjectionPoint(115);
    const v114 = {

        h: 83.05891337575599,

        m(a91, a92) {
FuzzerInjectionPoint(118);
            a92 ?? a92;
FuzzerInjectionPoint(119);
            const v94 = this[83.05891337575599];
FuzzerInjectionPoint(120);
            v94 ?? v94;
FuzzerInjectionPoint(121);
            const t2 = "boolean";
FuzzerInjectionPoint(122);
            t2[6] = "boolean";
FuzzerInjectionPoint(123);
            const v97 = a92 === "boolean";
FuzzerInjectionPoint(124);
            v97 && v97;
FuzzerInjectionPoint(125);
            9007199254740991 ^ 9007199254740991;
FuzzerInjectionPoint(126);
            1 - 1;
FuzzerInjectionPoint(127);
            let v104 = 2.2262478792180034e+307;
FuzzerInjectionPoint(128);
            v104--;
FuzzerInjectionPoint(129);
            v87++;
FuzzerInjectionPoint(130);
            Math.atan2();
FuzzerInjectionPoint(131);
            Math.sinh();
FuzzerInjectionPoint(132);
            Math.atan2();
FuzzerInjectionPoint(133);
            try {
FuzzerInjectionPoint(134);
                super.o();
FuzzerInjectionPoint(135);
            } catch(e111) {
FuzzerInjectionPoint(136);
                const v112 = e111?.__defineSetter__;
FuzzerInjectionPoint(137);
                try { new v112(9007199254740991, v87); } catch (e) {}
FuzzerInjectionPoint(138);
            }
FuzzerInjectionPoint(139);
            v86.g = v104;
FuzzerInjectionPoint(140);
            return f51;
FuzzerInjectionPoint(141);
        },

    };
FuzzerInjectionPoint(143);
    v114.m(-1e-15);
FuzzerInjectionPoint(144);
    return v114;
FuzzerInjectionPoint(145);
}
FuzzerInjectionPoint(146);
f51();
FuzzerInjectionPoint(147);
f51();
FuzzerInjectionPoint(148);
/BP/musgiy.sticky;
FuzzerInjectionPoint(149);
/0L\w|\d?/mugiy;
FuzzerInjectionPoint(150);
const v121 = /[jfoo(?<!bar)baz]/udsy;
FuzzerInjectionPoint(151);
const v127 = new Int32Array(9);
FuzzerInjectionPoint(152);
try { v127.with(v127, v121); } catch (e) {}
FuzzerInjectionPoint(153);
203 >> 203;
FuzzerInjectionPoint(154);
203 >> 203;
FuzzerInjectionPoint(155);
Int16Array.BYTES_PER_ELEMENT = Int16Array;
FuzzerInjectionPoint(156);
new Int16Array(f51);
FuzzerInjectionPoint(157);
-Math.expm1();
FuzzerInjectionPoint(158);
const v138 = WeakSet?.constructor;
FuzzerInjectionPoint(159);
try { new v138(WeakSet); } catch (e) {}
FuzzerInjectionPoint(160);
class C140 extends WeakSet {

}
FuzzerInjectionPoint(162);
9 - 9;
FuzzerInjectionPoint(163);
Int32Array.prototype = Int32Array;
FuzzerInjectionPoint(164);
447 & 447;
FuzzerInjectionPoint(165);
8 + 8;
FuzzerInjectionPoint(166);
[v29,v21,[v20,1e-15,0.7445986454425726,v21,-207.33561035990272],-207.33561035990272,v22];
FuzzerInjectionPoint(167);
[-207.33561035990272,v21];
FuzzerInjectionPoint(168);
const v157 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

    0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x0E,

    0x02, 0x60, 0x06, 0x7D, 0x7E, 0x7E, 0x7E, 0x7D, 0x7E, 0x00,

    0x60, 0x01, 0x7C, 0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00,

    0x05, 0x03, 0x01, 0x04, 0x07, 0x0D, 0x05, 0x02, 0x00, 0x00,

    0x00, 0x01, 0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01,

    0x00, 0x0A, 0x01, 0x00,

])));
FuzzerInjectionPoint(176);
v157.exports;
FuzzerInjectionPoint(177);
gc();