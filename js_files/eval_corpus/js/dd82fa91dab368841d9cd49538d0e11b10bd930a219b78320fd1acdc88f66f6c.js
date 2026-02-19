
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
[65535,1910538375,-8436,-2,0,129,-2147483647,-9007199254740992];
FuzzerInjectionPoint(2);
[4294967297,-4294967296,-55752,536870887,-1092665466,1073741825,6,-317728963];
FuzzerInjectionPoint(3);
const v2 = [1029401286,-9007199254740990,-40683];
FuzzerInjectionPoint(4);
class C6 {

    set g(a8) {
FuzzerInjectionPoint(6);
        v2.e = a8;
FuzzerInjectionPoint(7);
        const t6 = {};
FuzzerInjectionPoint(8);
        t6.g = 2n;
FuzzerInjectionPoint(9);
        const v10 = {};
FuzzerInjectionPoint(10);
        v10.g = 2n;
FuzzerInjectionPoint(11);
        v10.a = -737589614n;
FuzzerInjectionPoint(12);
        const v11 = {};
FuzzerInjectionPoint(13);
        v11.g = 2n;
FuzzerInjectionPoint(14);
        v11.a = -737589614n;
FuzzerInjectionPoint(15);
        v11.f = this;
FuzzerInjectionPoint(16);
        const v12 = {};
FuzzerInjectionPoint(17);
        v12.g = 2n;
FuzzerInjectionPoint(18);
        v12.a = -737589614n;
FuzzerInjectionPoint(19);
        v12.c = v2;
FuzzerInjectionPoint(20);
    }

}
FuzzerInjectionPoint(22);
new C6();
FuzzerInjectionPoint(23);
const v14 = new C6();
FuzzerInjectionPoint(24);
const v15 = new C6();
FuzzerInjectionPoint(25);
class C16 {

    static m(a18, a19, a20, a21) {
FuzzerInjectionPoint(27);
        let v22;
FuzzerInjectionPoint(28);
        try { v22 = v15.isExtensible(a20, a21, a20, this); } catch (e) {}
FuzzerInjectionPoint(29);
        function f23() {
FuzzerInjectionPoint(30);
            return v22;
FuzzerInjectionPoint(31);
        }
FuzzerInjectionPoint(32);
        return v2;
FuzzerInjectionPoint(33);
    }

    h = -737589614n;

    [v2] = v14;

    2147483647;

    1073741824;

}
FuzzerInjectionPoint(39);
const v24 = new C16();
FuzzerInjectionPoint(40);
new C16();
FuzzerInjectionPoint(41);
new C16();
FuzzerInjectionPoint(42);
let v31 = new WebAssembly.Memory({ initial: 9, maximum: 14699, address: 'i32' });
FuzzerInjectionPoint(43);
try { v31.grow(Int8Array); } catch (e) {}
FuzzerInjectionPoint(44);
function f34(a35, a36, a37) {
FuzzerInjectionPoint(45);
    try { a37.type(); } catch (e) {}
FuzzerInjectionPoint(46);
    const v39 = a37++;
FuzzerInjectionPoint(47);
    v39 >>> v39;
FuzzerInjectionPoint(48);
    const v42 = new Set();
FuzzerInjectionPoint(49);
    const v43 = [3.0,0.3833305046268378,5.0,538.6410799545085,1000000000.0,-1000000000000.0,0.42671610529362636];
FuzzerInjectionPoint(50);
    const v44 = [-0.0,-1000000000.0,-4.104578421082294,272697.5454249114,2.0,785016.518775908,0.8739663641742147,-1e-15,0.0];
FuzzerInjectionPoint(51);
    try { v44.includes("toString"); } catch (e) {}
FuzzerInjectionPoint(52);
    ("c").matchAll(/UceYo*/mudsg);
FuzzerInjectionPoint(53);
    return arguments;
FuzzerInjectionPoint(54);
    function f51() {
FuzzerInjectionPoint(55);
        try { Math.round(1n); } catch (e) {}
FuzzerInjectionPoint(56);
        return 1n;
FuzzerInjectionPoint(57);
    }
FuzzerInjectionPoint(58);
    f51();
FuzzerInjectionPoint(59);
    v44["unshift"](Float64Array, v43);
FuzzerInjectionPoint(60);
    [0.5093363633504279,-2.220446049250313e-16,-770140.2550840684,-1.6419775390635512e+308,-1e-15,1.0,-3.0,-1.7435584940026449e+308];
FuzzerInjectionPoint(61);
    function f58(a59, a60, a61, a62) {
FuzzerInjectionPoint(62);
        a61.pop();
FuzzerInjectionPoint(63);
        const v73 = {

            p(a65, a66) {
FuzzerInjectionPoint(65);
                class C67 {

                    static {
FuzzerInjectionPoint(67);
                        try {
FuzzerInjectionPoint(68);
                            const v69 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

                                0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

                                0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

                                0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

                                0x01, 0x00,

                            ])));
FuzzerInjectionPoint(74);
                            const v70 = v69.exports;
FuzzerInjectionPoint(75);
                            v70.f = v70;
FuzzerInjectionPoint(76);
                        } catch(e71) {
FuzzerInjectionPoint(77);
                            e71.stack;
FuzzerInjectionPoint(78);
                        }
FuzzerInjectionPoint(79);
                    }

                }
FuzzerInjectionPoint(81);
                return a65;
FuzzerInjectionPoint(82);
            },

            ...v42,

            5: 732,

            g: v31,

            [1n]: 1n,

            d: 732,

            ...v24,

        };
FuzzerInjectionPoint(90);
    }
FuzzerInjectionPoint(91);
    f58.length = f58;
FuzzerInjectionPoint(92);
}
FuzzerInjectionPoint(93);
f34("toString", undefined, v31);
FuzzerInjectionPoint(94);
%OptimizeMaglevOnNextCall(f34);
FuzzerInjectionPoint(95);
const v75 = new Int8Array(732);
FuzzerInjectionPoint(96);
const v76 = {};
FuzzerInjectionPoint(97);
class C77 {

}
FuzzerInjectionPoint(99);
class C78 {

}
FuzzerInjectionPoint(101);
let v79 = 128;
FuzzerInjectionPoint(102);
v79 | v79;
FuzzerInjectionPoint(103);
function f81(a82, a83, a84) {
FuzzerInjectionPoint(104);
    const v85 = [];
FuzzerInjectionPoint(105);
    const v89 = [190150727,Map];
FuzzerInjectionPoint(106);
    const v90 = [v89,Map,-7.953914561641313];
FuzzerInjectionPoint(107);
    try { v89(Map, ...v89, ...v90, ...v85); } catch (e) {}
FuzzerInjectionPoint(108);
}
FuzzerInjectionPoint(109);
f81();
FuzzerInjectionPoint(110);
f81();
FuzzerInjectionPoint(111);
try { new Float64Array(732, undefined, Int8Array); } catch (e) {}
FuzzerInjectionPoint(112);
const v96 = new Float64Array(v79);
FuzzerInjectionPoint(113);
const v98 = this?.TypeError;
FuzzerInjectionPoint(114);
try { new v98(f34); } catch (e) {}
FuzzerInjectionPoint(115);
const v100 = this.console;
FuzzerInjectionPoint(116);
try { v100.profile(); } catch (e) {}
FuzzerInjectionPoint(117);
v100.profileEnd();
FuzzerInjectionPoint(118);
const v114 = {

    valueOf(a107, a108) {
FuzzerInjectionPoint(120);
    },

    o(a110, a111) {
FuzzerInjectionPoint(122);
    },

    [255](a113) {
FuzzerInjectionPoint(124);
    },

};
FuzzerInjectionPoint(126);
const v115 = typeof v96;
FuzzerInjectionPoint(127);
function f117() {
FuzzerInjectionPoint(128);
    for (let v118 = 0; v118 < 5; v118++) {
FuzzerInjectionPoint(129);
    }
FuzzerInjectionPoint(130);
}
FuzzerInjectionPoint(131);
v115 === "bigint";
FuzzerInjectionPoint(132);
v75.buffer &= 732;
FuzzerInjectionPoint(133);
v79 |= v79;
FuzzerInjectionPoint(134);
127 !== 127;
FuzzerInjectionPoint(135);
Int16Array.a = Int16Array;
FuzzerInjectionPoint(136);
const v123 = new Int16Array(127);
FuzzerInjectionPoint(137);
173 >>> 173;
FuzzerInjectionPoint(138);
v123.length ||= -1000.0;
FuzzerInjectionPoint(139);
v75.length >>= 127;
FuzzerInjectionPoint(140);
47943n % 47943n;
FuzzerInjectionPoint(141);
function f135() {
FuzzerInjectionPoint(142);
}
FuzzerInjectionPoint(143);
f135.caller = f135;
FuzzerInjectionPoint(144);
let v136 = {};
FuzzerInjectionPoint(145);
function f137() {
FuzzerInjectionPoint(146);
    const v138 = [53896,2,16,536870887,2146392764,4294967297,-4294967295];
FuzzerInjectionPoint(147);
    const v139 = [54984];
FuzzerInjectionPoint(148);
    v138.concat(...v139, ...v139);
FuzzerInjectionPoint(149);
    for (let v141 = 0; v141 < 5; v141++) {
FuzzerInjectionPoint(150);
        v136--;
FuzzerInjectionPoint(151);
        function f143(a144, a145, a146) {
FuzzerInjectionPoint(152);
            return f143;
FuzzerInjectionPoint(153);
        }
FuzzerInjectionPoint(154);
    }
FuzzerInjectionPoint(155);
}
FuzzerInjectionPoint(156);
f137();
FuzzerInjectionPoint(157);
const v148 = [4096,13,1024,129,1199911847,10,-11,9];
FuzzerInjectionPoint(158);
const v149 = {};
FuzzerInjectionPoint(159);
v149.b = v149;
FuzzerInjectionPoint(160);
v149.set = f135;
FuzzerInjectionPoint(161);
const v151 = new Proxy(v148, v149);
FuzzerInjectionPoint(162);
let v152;
FuzzerInjectionPoint(163);
try { v152 = v151.pop(); } catch (e) {}
FuzzerInjectionPoint(164);
v152 ?? v152;
FuzzerInjectionPoint(165);
const v154 = new Int8Array(173);
FuzzerInjectionPoint(166);
const v155 = v154.lastIndexOf(753.8442648431521);
FuzzerInjectionPoint(167);
v155 - v155;