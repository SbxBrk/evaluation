
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C3 {

    static #n(a5, a6) {
FuzzerInjectionPoint(3);
        a5.length -= a6;
FuzzerInjectionPoint(4);
        super.d -= "bigint";
FuzzerInjectionPoint(5);
        function F7(a9, a10) {
FuzzerInjectionPoint(6);
            if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(7);
            this.f = a9;
FuzzerInjectionPoint(8);
            this.g = "sticky";
FuzzerInjectionPoint(9);
            this.b = a10;
FuzzerInjectionPoint(10);
        }
FuzzerInjectionPoint(11);
        new F7("sticky", this);
FuzzerInjectionPoint(12);
        new F7("bigint", "bigint");
FuzzerInjectionPoint(13);
        new F7("sticky", a6);
FuzzerInjectionPoint(14);
        return this;
FuzzerInjectionPoint(15);
    }

}
FuzzerInjectionPoint(17);
new C3();
FuzzerInjectionPoint(18);
new C3();
FuzzerInjectionPoint(19);
new C3();
FuzzerInjectionPoint(20);
class C17 {

    static #h;

    #valueOf(a19, a20, a21) {
FuzzerInjectionPoint(23);
        let v18 = this;
FuzzerInjectionPoint(24);
        a21[v18--] = "function";
FuzzerInjectionPoint(25);
        return a20;
FuzzerInjectionPoint(26);
    }

    static #g;

    static ["bigint"];

    129 = "sticky";

    5;

}
FuzzerInjectionPoint(32);
new C17();
FuzzerInjectionPoint(33);
new C17();
FuzzerInjectionPoint(34);
new C17();
FuzzerInjectionPoint(35);
const v26 = [1.7976931348623157e+308,-4.0,-4.2175881447095165,NaN,9.488495122270616e+306,0.815559973799258,-1000000000.0,1000.0,1000.0,2.220446049250313e-16];
FuzzerInjectionPoint(36);
v26.g = v26;
FuzzerInjectionPoint(37);
v26[7] = v26;
FuzzerInjectionPoint(38);
function f27() {
FuzzerInjectionPoint(39);
    return f27;
FuzzerInjectionPoint(40);
}
FuzzerInjectionPoint(41);
class C31 {

    static h;

    set b(a33) {
FuzzerInjectionPoint(44);
        const v37 = (this >> -2.2250738585072014e-308) >> 128;
FuzzerInjectionPoint(45);
        const v38 = a33 * 128;
FuzzerInjectionPoint(46);
        Math.ceil(a33);
FuzzerInjectionPoint(47);
        Math.log1p(v37);
FuzzerInjectionPoint(48);
        v38 >>> 128;
FuzzerInjectionPoint(49);
    }

    static ["object"] = "o";

    10 = "o";

    static 3681;

    ["object"];

}
FuzzerInjectionPoint(55);
const v42 = new C31();
FuzzerInjectionPoint(56);
const v43 = new C31();
FuzzerInjectionPoint(57);
const v44 = new C31(v43, v42);
FuzzerInjectionPoint(58);
const v46 = new Date();
FuzzerInjectionPoint(59);
const v47 = v46?.getMonth;
FuzzerInjectionPoint(60);
try { new v47(); } catch (e) {}
FuzzerInjectionPoint(61);
/a\w/uiy;
FuzzerInjectionPoint(62);
const v53 = /5/mdvgi;
FuzzerInjectionPoint(63);
v53.b = v44;
FuzzerInjectionPoint(64);
v53.b = v53;
FuzzerInjectionPoint(65);
/f\p{General_Category=Decimal_Number}[G]/uds;
FuzzerInjectionPoint(66);
Int16Array.toString = Date;
FuzzerInjectionPoint(67);
const v57 = new Int16Array(2, 2, Date);
FuzzerInjectionPoint(68);
try {
FuzzerInjectionPoint(69);
    const v60 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

        0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

        0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

        0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

        0x01, 0x00,

    ])));
FuzzerInjectionPoint(75);
    const v61 = v60.exports;
FuzzerInjectionPoint(76);
    v61.f = v61;
FuzzerInjectionPoint(77);
} catch(e62) {
FuzzerInjectionPoint(78);
    e62.stack;
FuzzerInjectionPoint(79);
}
FuzzerInjectionPoint(80);
try { new Uint8Array(2, 2, Uint8Array); } catch (e) {}
FuzzerInjectionPoint(81);
const v65 = new Uint8Array(257);
FuzzerInjectionPoint(82);
let v66;
FuzzerInjectionPoint(83);
try { v66 = v65.join(Int16Array); } catch (e) {}
FuzzerInjectionPoint(84);
const v69 = new Int8Array(2927);
FuzzerInjectionPoint(85);
v69[2227] = v69;
FuzzerInjectionPoint(86);
function f70() {
FuzzerInjectionPoint(87);
    return Int16Array;
FuzzerInjectionPoint(88);
}
FuzzerInjectionPoint(89);
f70.e = "42702";
FuzzerInjectionPoint(90);
f70.e = f70;
FuzzerInjectionPoint(91);
function f71(a72, a73) {
FuzzerInjectionPoint(92);
    const v80 = {

        get a() {
FuzzerInjectionPoint(94);
            const v78 = super.e;
FuzzerInjectionPoint(95);
            function f79() {
FuzzerInjectionPoint(96);
                return v78;
FuzzerInjectionPoint(97);
            }
FuzzerInjectionPoint(98);
            return v69;
FuzzerInjectionPoint(99);
        },

        [v65]: 2927,

    };
FuzzerInjectionPoint(102);
    v80.c = v66;
FuzzerInjectionPoint(103);
    v80.c = v80;
FuzzerInjectionPoint(104);
    return v80;
FuzzerInjectionPoint(105);
}
FuzzerInjectionPoint(106);
f71(257, Int8Array);
FuzzerInjectionPoint(107);
f71(257, Int16Array);
FuzzerInjectionPoint(108);
f71(257, f71);
FuzzerInjectionPoint(109);
function f84() {
FuzzerInjectionPoint(110);
}
FuzzerInjectionPoint(111);
function f85(a86) {
FuzzerInjectionPoint(112);
    f71 ??= a86;
FuzzerInjectionPoint(113);
    return -7.286270863620583;
FuzzerInjectionPoint(114);
}
FuzzerInjectionPoint(115);
f84.toString = f85;
FuzzerInjectionPoint(116);
const v90 = [f84];
FuzzerInjectionPoint(117);
const v92 = [[f84,v90,v90,f84],f84,v90];
FuzzerInjectionPoint(118);
v92[2] = v92;
FuzzerInjectionPoint(119);
class C93 {

    #c;

    set a(a95) {
FuzzerInjectionPoint(122);
        Math.clz32(a95);
FuzzerInjectionPoint(123);
        2 ^ a95;
FuzzerInjectionPoint(124);
        const v101 = 16 % 16;
FuzzerInjectionPoint(125);
        ~(v101 & a95);
FuzzerInjectionPoint(126);
        v101.expm1(v101);
FuzzerInjectionPoint(127);
        a95 % 2;
FuzzerInjectionPoint(128);
        ([-47675,-64045,1376283592,4,2147483649,-65537,512,-16873,268435440,-2]).constructor.fromAsync(Date);
FuzzerInjectionPoint(129);
        Math.sinh(0.3683646960411906);
FuzzerInjectionPoint(130);
        function f113(a114) {
FuzzerInjectionPoint(131);
            return f113;
FuzzerInjectionPoint(132);
        }
FuzzerInjectionPoint(133);
        function F115(a117, a118) {
FuzzerInjectionPoint(134);
            if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(135);
            this.f = f113;
FuzzerInjectionPoint(136);
        }
FuzzerInjectionPoint(137);
    }

    g = v90;

    static 182;

}
FuzzerInjectionPoint(141);
C93.valueOf = f70;
FuzzerInjectionPoint(142);
function f119(a120) {
FuzzerInjectionPoint(143);
    2147483649 >>> 2147483649;
FuzzerInjectionPoint(144);
    class C123 {

        static [2147483649];

    }
FuzzerInjectionPoint(147);
    C123[2147483649];
FuzzerInjectionPoint(148);
    return 257;
FuzzerInjectionPoint(149);
}
FuzzerInjectionPoint(150);
C93.toString = f119;
FuzzerInjectionPoint(151);
new C93();
FuzzerInjectionPoint(152);
const v126 = new C93();
FuzzerInjectionPoint(153);
v126[Symbol.toStringTag] = v43;
FuzzerInjectionPoint(154);
function f129() {
FuzzerInjectionPoint(155);
    try { new Uint8ClampedArray(f129, f129, f129); } catch (e) {}
FuzzerInjectionPoint(156);
    const v132 = new Uint8ClampedArray(2927);
FuzzerInjectionPoint(157);
    v132.valueOf = f84;
FuzzerInjectionPoint(158);
    v132[1665] = v132;
FuzzerInjectionPoint(159);
    return v57;
FuzzerInjectionPoint(160);
}
FuzzerInjectionPoint(161);
v126.valueOf = f129;
FuzzerInjectionPoint(162);
const v133 = v126.g;
FuzzerInjectionPoint(163);
try { v133.reduce(v43); } catch (e) {}
FuzzerInjectionPoint(164);
new C93();
FuzzerInjectionPoint(165);
9007199254740992n * 9007199254740992n;
FuzzerInjectionPoint(166);
const v140 = new Date(65537);
FuzzerInjectionPoint(167);
v140.toLocaleTimeString(65537, v140);
FuzzerInjectionPoint(168);
try { new WeakMap(); } catch (e) {}
FuzzerInjectionPoint(169);
const v144 = new WeakMap();
FuzzerInjectionPoint(170);
try { v144.has(v90); } catch (e) {}
FuzzerInjectionPoint(171);
function f146(a147, a148, a149) {
FuzzerInjectionPoint(172);
    function f150() {
FuzzerInjectionPoint(173);
    }
FuzzerInjectionPoint(174);
    function f151(a152) {
FuzzerInjectionPoint(175);
    }
FuzzerInjectionPoint(176);
    const v161 = {

        toString(a154, a155) {
FuzzerInjectionPoint(178);
        },

        valueOf(a158, a159) {
FuzzerInjectionPoint(180);
            const t0 = /[^123]+/muds;
FuzzerInjectionPoint(181);
            t0[5] ^= a147;
FuzzerInjectionPoint(182);
        },

    };
FuzzerInjectionPoint(184);
}
FuzzerInjectionPoint(185);
256 - 256;
FuzzerInjectionPoint(186);
const v165 = [-16787,-1098236850];
FuzzerInjectionPoint(187);
function F166(a168, a169) {
FuzzerInjectionPoint(188);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(189);
    function f170() {
FuzzerInjectionPoint(190);
    }
FuzzerInjectionPoint(191);
}
FuzzerInjectionPoint(192);
try { F166.bind(256); } catch (e) {}
FuzzerInjectionPoint(193);
function f173() {
FuzzerInjectionPoint(194);
}
FuzzerInjectionPoint(195);
[-207.33561035990272,v165];
FuzzerInjectionPoint(196);
const v175 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

    0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

    0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

    0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

    0x01, 0x00,

])));
FuzzerInjectionPoint(202);
gc(v92, "u83bH", C93);
FuzzerInjectionPoint(203);
f27.caller;