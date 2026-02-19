
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
new Int32Array(252);
FuzzerInjectionPoint(2);
new Int32Array(257);
FuzzerInjectionPoint(3);
const v8 = new Float32Array(16);
FuzzerInjectionPoint(4);
const v16 = [0.6009415045302157];
FuzzerInjectionPoint(5);
v16[0] = v16;
FuzzerInjectionPoint(6);
function f17(a18, a19, a20) {
FuzzerInjectionPoint(7);
    a18.g = a20;
FuzzerInjectionPoint(8);
    a18.g = a18;
FuzzerInjectionPoint(9);
    return a20;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
const v21 = [0.7203231054980466,0.0,0.30565775390005023,-5.0,-5.0];
FuzzerInjectionPoint(12);
Object.defineProperty(v21, Symbol.toPrimitive, { enumerable: true, value: f17 });
FuzzerInjectionPoint(13);
v21[Symbol.toPrimitive] = f17;
FuzzerInjectionPoint(14);
function f26(a27) {
FuzzerInjectionPoint(15);
    let v28;
FuzzerInjectionPoint(16);
    try { v28 = a27(v8, a27); } catch (e) {}
FuzzerInjectionPoint(17);
    function F29(a31, a32, a33, a34) {
FuzzerInjectionPoint(18);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(19);
        this.c = v28;
FuzzerInjectionPoint(20);
        this.e = Float32Array;
FuzzerInjectionPoint(21);
    }
FuzzerInjectionPoint(22);
    new F29(v28, -5, 65535, 10);
FuzzerInjectionPoint(23);
    new F29(10, 13215299, -48484, 3);
FuzzerInjectionPoint(24);
    new F29(v28, 3, a27, -5);
FuzzerInjectionPoint(25);
    return F29;
FuzzerInjectionPoint(26);
}
FuzzerInjectionPoint(27);
v21.valueOf = f26;
FuzzerInjectionPoint(28);
const v38 = [0.3245795695367565,-0.0,3.0,1.192800424474539e+307];
FuzzerInjectionPoint(29);
const v39 = v38[3];
FuzzerInjectionPoint(30);
const v43 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

    0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x05,

    0x01, 0x60, 0x01, 0x7E, 0x00, 0x03, 0x01, 0x00, 0x04, 0x01,

    0x00, 0x05, 0x06, 0x01, 0x05, 0x03, 0xE8, 0xAD, 0x06, 0x0D,

    0x03, 0x01, 0x00, 0x00, 0x06, 0x0D, 0x01, 0x7C, 0x01, 0x44,

    0x5E, 0x47, 0x6C, 0x5C, 0x81, 0xC6, 0x2B, 0x41, 0x0B, 0x07,

    0x07, 0x01, 0x03, 0x77, 0x67, 0x30, 0x03, 0x00, 0x09, 0x01,

    0x00, 0x0A, 0x01, 0x00,

])));
FuzzerInjectionPoint(39);
v43[137] = v38;
FuzzerInjectionPoint(40);
v43[137] = v21;
FuzzerInjectionPoint(41);
const v44 = v43.exports;
FuzzerInjectionPoint(42);
const v47 = new Uint16Array(1000);
FuzzerInjectionPoint(43);
let v48;
FuzzerInjectionPoint(44);
try { v48 = v47.some(13215299); } catch (e) {}
FuzzerInjectionPoint(45);
new Float64Array(152);
FuzzerInjectionPoint(46);
let v54;
FuzzerInjectionPoint(47);
try { v54 = new Int8Array(13215299, v21, 10); } catch (e) {}
FuzzerInjectionPoint(48);
Object.defineProperty(v54, "undefined", { writable: true, configurable: true, enumerable: true, value: v54 });
FuzzerInjectionPoint(49);
v54.undefined = v16;
FuzzerInjectionPoint(50);
v54.undefined = 1000;
FuzzerInjectionPoint(51);
const v55 = new Int8Array(137);
FuzzerInjectionPoint(52);
const v59 = {

    get a() {
FuzzerInjectionPoint(54);
        arguments.e = this;
FuzzerInjectionPoint(55);
        arguments.e = arguments;
FuzzerInjectionPoint(56);
        return arguments;
FuzzerInjectionPoint(57);
    },

};
FuzzerInjectionPoint(59);
const v60 = { ...v59 };
FuzzerInjectionPoint(60);
v43[137] *= 1000;
FuzzerInjectionPoint(61);
v39[10] = Float64Array;
FuzzerInjectionPoint(62);
const v63 = 9 >> 9;
FuzzerInjectionPoint(63);
Math.atan2(v63, v63);
FuzzerInjectionPoint(64);
function F65() {
FuzzerInjectionPoint(65);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(66);
    function f70(a71, a72, a73) {
FuzzerInjectionPoint(67);
        const v77 = {

            [Set](a75, a76) {
FuzzerInjectionPoint(69);
            },

            f: a72,

            __proto__: BigInt64Array,

        };
FuzzerInjectionPoint(73);
        return BigInt64Array;
FuzzerInjectionPoint(74);
    }
FuzzerInjectionPoint(75);
    f70(4, f70);
FuzzerInjectionPoint(76);
    %OptimizeFunctionOnNextCall(f70);
FuzzerInjectionPoint(77);
}
FuzzerInjectionPoint(78);
const v79 = new F65();
FuzzerInjectionPoint(79);
const v80 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

    0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

    0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

    0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

    0x01, 0x00,

])));
FuzzerInjectionPoint(85);
v44 ?? v47;
FuzzerInjectionPoint(86);
const v82 = v48 in v54;
FuzzerInjectionPoint(87);
+v21;
FuzzerInjectionPoint(88);
1000.0 === 1000.0;
FuzzerInjectionPoint(89);
Uint8ClampedArray.e = v82;
FuzzerInjectionPoint(90);
Uint8ClampedArray.e = v79;
FuzzerInjectionPoint(91);
Uint8ClampedArray.e = Uint8ClampedArray;
FuzzerInjectionPoint(92);
new Uint8ClampedArray(1);
FuzzerInjectionPoint(93);
let v93 = 3;
FuzzerInjectionPoint(94);
v93--;
FuzzerInjectionPoint(95);
new Float32Array(v93);
FuzzerInjectionPoint(96);
class C98 {

    static #valueOf(a100) {
FuzzerInjectionPoint(98);
        const v102 = {};
FuzzerInjectionPoint(99);
    }

}
FuzzerInjectionPoint(101);
class C103 extends C98 {

}
FuzzerInjectionPoint(103);
const v104 = new C103();
FuzzerInjectionPoint(104);
14 + 14;
FuzzerInjectionPoint(105);
new Int8Array(14);
FuzzerInjectionPoint(106);
function f108() {
FuzzerInjectionPoint(107);
    function f109() {
FuzzerInjectionPoint(108);
    }
FuzzerInjectionPoint(109);
    function f110(a111, a112, a113) {
FuzzerInjectionPoint(110);
    }
FuzzerInjectionPoint(111);
    Object.defineProperty(f110, "d", { configurable: true, enumerable: true, value: 1e-15 });
FuzzerInjectionPoint(112);
    f110.d = f110;
FuzzerInjectionPoint(113);
    const v116 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

        0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x0C,

        0x02, 0x60, 0x03, 0x6F, 0x6F, 0x6F, 0x01, 0x6F, 0x60, 0x00,

        0x01, 0x6F, 0x02, 0x31, 0x02, 0x07, 0x69, 0x6D, 0x70, 0x6F,

        0x72, 0x74, 0x73, 0x0D, 0x69, 0x6D, 0x70, 0x6F, 0x72, 0x74,

        0x5F, 0x30, 0x5F, 0x76, 0x31, 0x31, 0x30, 0x00, 0x00, 0x07,

        0x69, 0x6D, 0x70, 0x6F, 0x72, 0x74, 0x73, 0x0D, 0x69, 0x6D,

        0x70, 0x6F, 0x72, 0x74, 0x5F, 0x31, 0x5F, 0x76, 0x31, 0x30,

        0x39, 0x00, 0x01, 0x03, 0x01, 0x00, 0x04, 0x04, 0x01, 0x70,

        0x00, 0x0A, 0x05, 0x06, 0x01, 0x05, 0x01, 0xD0, 0xC0, 0x0F,

        0x06, 0x01, 0x00, 0x07, 0x07, 0x01, 0x03, 0x77, 0x74, 0x30,

        0x01, 0x00, 0x09, 0x0D, 0x01, 0x02, 0x00, 0x41, 0x00, 0x0B,

        0x00, 0x05, 0x00, 0x00, 0x01, 0x01, 0x00, 0x0A, 0x01, 0x00,

    ])),

    { imports: {

        import_0_v110: f110,

        import_1_v109: f109,

    } });
FuzzerInjectionPoint(131);
    let v117 = -1024;
FuzzerInjectionPoint(132);
    v117--;
FuzzerInjectionPoint(133);
    -(-1e-15);
FuzzerInjectionPoint(134);
    const v172 = {

        h: 83.05891337575599,

        m(a123, a124) {
FuzzerInjectionPoint(137);
            a124 ?? a124;
FuzzerInjectionPoint(138);
            const v126 = this[83.05891337575599];
FuzzerInjectionPoint(139);
            v126 ?? v126;
FuzzerInjectionPoint(140);
            v126 ?? v126;
FuzzerInjectionPoint(141);
            const v133 = ("sync").toString();
FuzzerInjectionPoint(142);
            const v134 = { execution: "sync", type: "minor" };
FuzzerInjectionPoint(143);
            v134.flavor = v39;
FuzzerInjectionPoint(144);
            v134.flavor = v117;
FuzzerInjectionPoint(145);
            v134.flavor = v134;
FuzzerInjectionPoint(146);
            gc(v134);
FuzzerInjectionPoint(147);
            const v136 = a124 === "boolean";
FuzzerInjectionPoint(148);
            v136 || v136;
FuzzerInjectionPoint(149);
            v136 && v136;
FuzzerInjectionPoint(150);
            try {
FuzzerInjectionPoint(151);
                const v143 = {

                    p(a140, a141) {
FuzzerInjectionPoint(153);
                        let v142 = new WebAssembly.Global({ value: "f64", mutable: false }, 4.319357700079234e+307);
FuzzerInjectionPoint(154);
                        return v142;
FuzzerInjectionPoint(155);
                    },

                    2433: "boolean",

                };
FuzzerInjectionPoint(158);
                v143.e = v143;
FuzzerInjectionPoint(159);
                v143.e = v133;
FuzzerInjectionPoint(160);
                v143.e = "boolean";
FuzzerInjectionPoint(161);
                const v144 = new Float32Array(137);
FuzzerInjectionPoint(162);
                const v147 = new Uint32Array(1668);
FuzzerInjectionPoint(163);
                class C151 extends Uint32Array {

                    constructor(a153, a154, a155) {
FuzzerInjectionPoint(165);
                        super(1668, a155);
FuzzerInjectionPoint(166);
                    }

                    #c;

                    #m(a160, a161, a162, a163) {
FuzzerInjectionPoint(169);
                        const v164 = a161.length;
FuzzerInjectionPoint(170);
                        super[9] = 9;
FuzzerInjectionPoint(171);
                        let v165;
FuzzerInjectionPoint(172);
                        try { v165 = v147.toSorted(a163); } catch (e) {}
FuzzerInjectionPoint(173);
                        %VerifyType(v165);
FuzzerInjectionPoint(174);
                        return v164;
FuzzerInjectionPoint(175);
                    }

                }
FuzzerInjectionPoint(177);
                const v166 = new C151("jBSz9", Uint32Array, 9);
FuzzerInjectionPoint(178);
                const v167 = new C151("undefined", v166, 9, v166, v144);
FuzzerInjectionPoint(179);
                const v168 = {};
FuzzerInjectionPoint(180);
                v168.e = v167;
FuzzerInjectionPoint(181);
                v168.e = "boolean";
FuzzerInjectionPoint(182);
                v168.h = -1e-15;
FuzzerInjectionPoint(183);
                const v169 = {};
FuzzerInjectionPoint(184);
                v169.e = "boolean";
FuzzerInjectionPoint(185);
                v169.h = -1e-15;
FuzzerInjectionPoint(186);
                v169.b = 3;
FuzzerInjectionPoint(187);
                const v170 = {};
FuzzerInjectionPoint(188);
                v170.d = a124;
FuzzerInjectionPoint(189);
                v170.e = "sync";
FuzzerInjectionPoint(190);
                v170.e = "boolean";
FuzzerInjectionPoint(191);
                v170.h = -1e-15;
FuzzerInjectionPoint(192);
                v170.d = v55;
FuzzerInjectionPoint(193);
            } catch(e171) {
FuzzerInjectionPoint(194);
            }
FuzzerInjectionPoint(195);
            return f108;
FuzzerInjectionPoint(196);
        },

    };
FuzzerInjectionPoint(198);
    function f173(a174, a175) {
FuzzerInjectionPoint(199);
        return { c: a175, 1: 0.0, ...a175 };
FuzzerInjectionPoint(200);
        return -5;
FuzzerInjectionPoint(201);
    }
FuzzerInjectionPoint(202);
    v172.constructor = f173;
FuzzerInjectionPoint(203);
    const v178 = v172?.constructor;
FuzzerInjectionPoint(204);
    try { new v178(v172); } catch (e) {}
FuzzerInjectionPoint(205);
    const v181 = v172.m(-1e-15).arguments;
FuzzerInjectionPoint(206);
    function f182() {
FuzzerInjectionPoint(207);
        return 1000.0;
FuzzerInjectionPoint(208);
    }
FuzzerInjectionPoint(209);
    function f183(a184) {
FuzzerInjectionPoint(210);
        class C189 {

            3418288198 = 536870889;

        }
FuzzerInjectionPoint(213);
        const v190 = new C189();
FuzzerInjectionPoint(214);
        function f191(a192, a193, a194, a195) {
FuzzerInjectionPoint(215);
            return { ...a195, [a193]: 536870889 };
FuzzerInjectionPoint(216);
        }
FuzzerInjectionPoint(217);
        f191(536870889, 3, 1073741824, f191(1000, 1073741824, -4096, v190));
FuzzerInjectionPoint(218);
    }
FuzzerInjectionPoint(219);
    Object.defineProperty(v181, "b", { configurable: true, get: f182, set: f183 });
FuzzerInjectionPoint(220);
    v181.b = f110;
FuzzerInjectionPoint(221);
    v181.b = v181;
FuzzerInjectionPoint(222);
}
FuzzerInjectionPoint(223);
f108();
FuzzerInjectionPoint(224);
WeakSet.e = 1;
FuzzerInjectionPoint(225);
WeakSet.e = v93;
FuzzerInjectionPoint(226);
class C201 extends WeakSet {

    get e() {
FuzzerInjectionPoint(228);
        for (; 10;) {
FuzzerInjectionPoint(229);
        }
FuzzerInjectionPoint(230);
    }

}
FuzzerInjectionPoint(232);
function f207(a208) {
FuzzerInjectionPoint(233);
    const v209 = [-47675,-64045,1376283592,4,2147483649,-65537,512,-16873,268435440,-2];
FuzzerInjectionPoint(234);
    v209[7] = v209;
FuzzerInjectionPoint(235);
}
FuzzerInjectionPoint(236);
Object.defineProperty(C201, "e", { configurable: true, enumerable: true, set: f207 });
FuzzerInjectionPoint(237);
C201.e = v104;
FuzzerInjectionPoint(238);
C201.e = C201;