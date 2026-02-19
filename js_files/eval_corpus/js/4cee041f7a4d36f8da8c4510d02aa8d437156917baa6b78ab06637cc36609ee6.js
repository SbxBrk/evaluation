
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
new Set();
FuzzerInjectionPoint(2);
const v7 = new WeakMap();
FuzzerInjectionPoint(3);
const v10 = new Uint8ClampedArray(1463);
FuzzerInjectionPoint(4);
const v14 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

    0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

    0x00, 0x03, 0x01, 0x00, 0x04, 0x04, 0x01, 0x70, 0x00, 0x0A,

    0x05, 0x03, 0x01, 0x00, 0x05, 0x06, 0x01, 0x00, 0x07, 0x07,

    0x01, 0x03, 0x77, 0x74, 0x30, 0x01, 0x00, 0x09, 0x01, 0x00,

    0x0A, 0x01, 0x00,

])));
FuzzerInjectionPoint(11);
v14.exports;
FuzzerInjectionPoint(12);
new Int16Array(151);
FuzzerInjectionPoint(13);
const v20 = new Int32Array(0);
FuzzerInjectionPoint(14);
function f21(a22, a23, a24) {
FuzzerInjectionPoint(15);
    const v41 = {

        __proto__: v10,

        c: Uint8ClampedArray,

        set a(a26) {
FuzzerInjectionPoint(19);
            for (const v27 in this) {
FuzzerInjectionPoint(20);
                new Int32Array(a26);
FuzzerInjectionPoint(21);
            }
FuzzerInjectionPoint(22);
            [11,13];
FuzzerInjectionPoint(23);
            [2147483647,35519,1073741825];
FuzzerInjectionPoint(24);
            [53468,7,5,-4294967297,9007199254740992];
FuzzerInjectionPoint(25);
        },

        p(a33, a34, a35) {
FuzzerInjectionPoint(27);
            const v36 = /abc|def/mudgy;
FuzzerInjectionPoint(28);
            /(?<a>(?<b>(?<c>(?<d>.).).).)4()9*/udi;
FuzzerInjectionPoint(29);
            const v38 = /a|bc/msi;
FuzzerInjectionPoint(30);
            let v39;
FuzzerInjectionPoint(31);
            try { v39 = v36.exec(v20); } catch (e) {}
FuzzerInjectionPoint(32);
            return v38 >>> v39;
FuzzerInjectionPoint(33);
        },

    };
FuzzerInjectionPoint(35);
    return v41;
FuzzerInjectionPoint(36);
}
FuzzerInjectionPoint(37);
f21(9n, -52001n, 0);
FuzzerInjectionPoint(38);
f21(-52001n, -52001n, 0);
FuzzerInjectionPoint(39);
const v44 = f21(-52001n, -52001n, 0);
FuzzerInjectionPoint(40);
[-536870912];
FuzzerInjectionPoint(41);
[-299419230,536870889,1428522247,2147483648,-5393,536870888,-536870912,57221,536870912];
FuzzerInjectionPoint(42);
[-65537,3,536870888,-9856,4,1735790511,-3,3];
FuzzerInjectionPoint(43);
[Infinity,Infinity];
FuzzerInjectionPoint(44);
[2,-1537836501,1000,15,-216891331,14,6,-65536,8];
FuzzerInjectionPoint(45);
[9007199254740990,-1558912774,-39889];
FuzzerInjectionPoint(46);
function F56() {
FuzzerInjectionPoint(47);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(48);
    this.e = 8;
FuzzerInjectionPoint(49);
}
FuzzerInjectionPoint(50);
const v59 = new F56();
FuzzerInjectionPoint(51);
function F60(a62) {
FuzzerInjectionPoint(52);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(53);
    this.g = this;
FuzzerInjectionPoint(54);
    a62[65536] = Uint16Array;
FuzzerInjectionPoint(55);
    this.b = v59;
FuzzerInjectionPoint(56);
    this.f = a62;
FuzzerInjectionPoint(57);
}
FuzzerInjectionPoint(58);
new F60(F60);
FuzzerInjectionPoint(59);
class C64 {

}
FuzzerInjectionPoint(61);
function f67(a68, a69, a70) {
FuzzerInjectionPoint(62);
    const v71 = { __proto__: a69, f: 9007199254740991, [536870888]: 1.5554632819502635e+308 };
FuzzerInjectionPoint(63);
}
FuzzerInjectionPoint(64);
function f72() {
FuzzerInjectionPoint(65);
}
FuzzerInjectionPoint(66);
class C73 extends f72 {

}
FuzzerInjectionPoint(68);
const v74 = new C73();
FuzzerInjectionPoint(69);
v74.constructor;
FuzzerInjectionPoint(70);
f67();
FuzzerInjectionPoint(71);
const v78 = [255,8,-4,1,1318086974];
FuzzerInjectionPoint(72);
const v83 = new Int32Array(1);
FuzzerInjectionPoint(73);
v83[0];
FuzzerInjectionPoint(74);
const v85 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

    0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

    0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

    0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

    0x01, 0x00,

])));
FuzzerInjectionPoint(80);
let v86;
FuzzerInjectionPoint(81);
try { v86 = new BigInt64Array(v78); } catch (e) {}
FuzzerInjectionPoint(82);
const v87 = [];
FuzzerInjectionPoint(83);
const v89 = { 1: "function" };
FuzzerInjectionPoint(84);
for (let v90 = 0; v90 < 100; v90++) {
FuzzerInjectionPoint(85);
    function f91() {
FuzzerInjectionPoint(86);
        const v92 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(87);
        for (let v93 = 0; v93 < 5; v93++) {
FuzzerInjectionPoint(88);
            v92 ^ v92;
FuzzerInjectionPoint(89);
        }
FuzzerInjectionPoint(90);
        return v92;
FuzzerInjectionPoint(91);
    }
FuzzerInjectionPoint(92);
    f91();
FuzzerInjectionPoint(93);
    let v96 = undefined;
FuzzerInjectionPoint(94);
    const v99 = {

        a: v86,

        [v87]: 3.0,

        4147777986: C73,

        ...C64,

        __proto__: v87,

        valueOf() {
FuzzerInjectionPoint(101);
            const v98 = {};
FuzzerInjectionPoint(102);
        },

    };
FuzzerInjectionPoint(104);
    v96 = v99;
FuzzerInjectionPoint(105);
    function f100() {
FuzzerInjectionPoint(106);
        const v101 = [11,-46062,11,8402];
FuzzerInjectionPoint(107);
        for (let v102 = 0; v102 < 5; v102++) {
FuzzerInjectionPoint(108);
            v101[v102];
FuzzerInjectionPoint(109);
        }
FuzzerInjectionPoint(110);
    }
FuzzerInjectionPoint(111);
    f100();
FuzzerInjectionPoint(112);
    new f100();
FuzzerInjectionPoint(113);
    try {
FuzzerInjectionPoint(114);
        v7.delete(v87);
FuzzerInjectionPoint(115);
    } catch(e107) {
FuzzerInjectionPoint(116);
    }
FuzzerInjectionPoint(117);
}
FuzzerInjectionPoint(118);
const v117 = ([1241390054,7,14,4294967296,-1409788010,-10,1073741823,-9]).flat();
FuzzerInjectionPoint(119);
const v119 = { f: v117 };
FuzzerInjectionPoint(120);
const v120 = `
FuzzerInjectionPoint(121);
    /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(122);
`;
FuzzerInjectionPoint(123);
const v125 = {

    [v120]: 1,

    value: v119,

    get f() {
FuzzerInjectionPoint(127);
        let v124;
FuzzerInjectionPoint(128);
        try { v124 = v119.stringify(this); } catch (e) {}
FuzzerInjectionPoint(129);
        return v124;
FuzzerInjectionPoint(130);
    },

};
FuzzerInjectionPoint(132);
const v126 = [449.38450831539944,-1000000000.0,59.53626402819964,3.0,-1e-15,209053.91153648333];
FuzzerInjectionPoint(133);
let v127 = 1;
FuzzerInjectionPoint(134);
v127--;
FuzzerInjectionPoint(135);
function f130() {
FuzzerInjectionPoint(136);
    let v131 = -663532.7850352083;
FuzzerInjectionPoint(137);
    const v132 = v131++;
FuzzerInjectionPoint(138);
    v132 * v132;
FuzzerInjectionPoint(139);
    const v134 = -v131;
FuzzerInjectionPoint(140);
    const v144 = {

        3735770665: v131,

        set a(a136) {
FuzzerInjectionPoint(143);
        },

        n(a138, a139, a140, a141) {
FuzzerInjectionPoint(145);
            v126.splice(v134);
FuzzerInjectionPoint(146);
            return a138;
FuzzerInjectionPoint(147);
        },

        [v127]: 8,

        get a() {
FuzzerInjectionPoint(150);
            return this;
FuzzerInjectionPoint(151);
        },

    };
FuzzerInjectionPoint(153);
    const v145 = v144.a;
FuzzerInjectionPoint(154);
    v145 ?? v145;
FuzzerInjectionPoint(155);
}
FuzzerInjectionPoint(156);
v44.toString = v44;
FuzzerInjectionPoint(157);
C64[221] = 1463;
FuzzerInjectionPoint(158);
Math.max(v117);
FuzzerInjectionPoint(159);
~-2147483648;
FuzzerInjectionPoint(160);
Math.acos(1.0970113283337927e+308);
FuzzerInjectionPoint(161);
Math.sinh(1.0970113283337927e+308);
FuzzerInjectionPoint(162);
1.0970113283337927e+308 * -2147483648;
FuzzerInjectionPoint(163);
f130();
FuzzerInjectionPoint(164);
f130();
FuzzerInjectionPoint(165);
const v157 = { ...v125 };