
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f3() {
FuzzerInjectionPoint(2);
    return 65536;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f7() {
FuzzerInjectionPoint(5);
    let v8 = 0.006747058553866703;
FuzzerInjectionPoint(6);
    const v13 = {

        c: 0.26466734924051094,

        __proto__: f7,

        0: f7,

        268435456: 177,

        f: v8,

        toString(a11, a12) {
FuzzerInjectionPoint(13);
            ({"h":v8,} = a12);
FuzzerInjectionPoint(14);
            return this;
FuzzerInjectionPoint(15);
        },

    };
FuzzerInjectionPoint(17);
    return v13;
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
new Uint32Array(f7());
FuzzerInjectionPoint(20);
function f18(a19, a20, a21, a22) {
FuzzerInjectionPoint(21);
    const v37 = {

        f: "j",

        [a20](a24, a25, a26) {
FuzzerInjectionPoint(24);
            this.console;
FuzzerInjectionPoint(25);
            function f29(a30) {
FuzzerInjectionPoint(26);
                const v36 = {

                    o(a32, a33, a34, a35) {
FuzzerInjectionPoint(28);
                        return a35;
FuzzerInjectionPoint(29);
                    },

                };
FuzzerInjectionPoint(31);
                return v36;
FuzzerInjectionPoint(32);
            }
FuzzerInjectionPoint(33);
            a26[865] = this;
FuzzerInjectionPoint(34);
            a21 |= a21;
FuzzerInjectionPoint(35);
            return a21;
FuzzerInjectionPoint(36);
        },

        __proto__: "j",

        8: 775813214,

        ..."log10",

        3487821098: "log10",

        ..."cause",

        b: a22,

        a: f3,

        g: a20,

    };
FuzzerInjectionPoint(46);
    return v37;
FuzzerInjectionPoint(47);
}
FuzzerInjectionPoint(48);
const v38 = f18(65536, 775813214, "cause", "cause");
FuzzerInjectionPoint(49);
const v39 = f18(65536, -134641760, "cause", "log10");
FuzzerInjectionPoint(50);
f18(65536, 65536, "j", "log10");
FuzzerInjectionPoint(51);
function F41(a43, a44, a45, a46) {
FuzzerInjectionPoint(52);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(53);
    this.e = "log10";
FuzzerInjectionPoint(54);
    this.a = a45;
FuzzerInjectionPoint(55);
}
FuzzerInjectionPoint(56);
new F41(v38, "log10", 65536, 775813214);
FuzzerInjectionPoint(57);
new F41(v39, "log10", -134641760, 65536);
FuzzerInjectionPoint(58);
new F41(v39, "cause", -134641760, 65536);
FuzzerInjectionPoint(59);
let v54 = new WebAssembly.Memory({ initial: 9, maximum: 14699, address: 'i32' });
FuzzerInjectionPoint(60);
try { v54.grow(Int8Array); } catch (e) {}
FuzzerInjectionPoint(61);
function f57(a58, a59, a60) {
FuzzerInjectionPoint(62);
    try { a60.type(); } catch (e) {}
FuzzerInjectionPoint(63);
    const v62 = a60++;
FuzzerInjectionPoint(64);
    let v63 = 0.016151942093684535;
FuzzerInjectionPoint(65);
    class C64 {

        static {
FuzzerInjectionPoint(67);
            try { this(); } catch (e) {}
FuzzerInjectionPoint(68);
            super.f;
FuzzerInjectionPoint(69);
        }

        static #valueOf(a69) {
FuzzerInjectionPoint(71);
            v63 = a69[1];
FuzzerInjectionPoint(72);
            Uint16Array(176);
FuzzerInjectionPoint(73);
            const v75 = new BigInt64Array();
FuzzerInjectionPoint(74);
            const v77 = new BigInt64Array(v75.subarray(), BigInt64Array, BigInt64Array);
FuzzerInjectionPoint(75);
            v77.BYTES_PER_ELEMENT;
FuzzerInjectionPoint(76);
            BigInt64Array(3);
FuzzerInjectionPoint(77);
            const v84 = new Float32Array(130);
FuzzerInjectionPoint(78);
            return v84;
FuzzerInjectionPoint(79);
        }

    }
FuzzerInjectionPoint(81);
    v62 >>> v62;
FuzzerInjectionPoint(82);
    const v87 = new Set();
FuzzerInjectionPoint(83);
    const v88 = [3.0,0.3833305046268378,5.0,538.6410799545085,1000000000.0,-1000000000000.0,0.42671610529362636];
FuzzerInjectionPoint(84);
    const v89 = [-0.0,-1000000000.0,-4.104578421082294,272697.5454249114,2.0,785016.518775908,0.8739663641742147,-1e-15,0.0];
FuzzerInjectionPoint(85);
    try { v89.includes("toString"); } catch (e) {}
FuzzerInjectionPoint(86);
    class C92 {

    }
FuzzerInjectionPoint(88);
    const v95 = new Uint8Array(2950);
FuzzerInjectionPoint(89);
    new Uint32Array(v95);
FuzzerInjectionPoint(90);
    v89["unshift"](Float64Array, v88);
FuzzerInjectionPoint(91);
    [0.5093363633504279,-2.220446049250313e-16,-770140.2550840684,-1.6419775390635512e+308,-1e-15,1.0,-3.0,-1.7435584940026449e+308];
FuzzerInjectionPoint(92);
    function f100(a101, a102, a103, a104) {
FuzzerInjectionPoint(93);
        a103.pop();
FuzzerInjectionPoint(94);
        const v106 = { ...v87 };
FuzzerInjectionPoint(95);
    }
FuzzerInjectionPoint(96);
    f100.length = f100;
FuzzerInjectionPoint(97);
}
FuzzerInjectionPoint(98);
f57("toString", undefined, v54);
FuzzerInjectionPoint(99);
%OptimizeMaglevOnNextCall(f57);
FuzzerInjectionPoint(100);
const v108 = new Int8Array(732);
FuzzerInjectionPoint(101);
let v109 = 128;
FuzzerInjectionPoint(102);
v109 | v109;
FuzzerInjectionPoint(103);
try { new Float64Array(732, undefined, Int8Array); } catch (e) {}
FuzzerInjectionPoint(104);
const v113 = new Float64Array(v109);
FuzzerInjectionPoint(105);
const v115 = this?.TypeError;
FuzzerInjectionPoint(106);
try { new v115(f57); } catch (e) {}
FuzzerInjectionPoint(107);
const v117 = this.console;
FuzzerInjectionPoint(108);
try { v117.profile(); } catch (e) {}
FuzzerInjectionPoint(109);
v117.profileEnd();
FuzzerInjectionPoint(110);
let v120 = "bigint";
FuzzerInjectionPoint(111);
("pop")[1];
FuzzerInjectionPoint(112);
const v133 = {

    3: v108,

    ..."toString",

    __proto__: v108,

    g: "pop",

    valueOf(a125, a126) {
FuzzerInjectionPoint(118);
        super.a;
FuzzerInjectionPoint(119);
        %VerifyType(v108);
FuzzerInjectionPoint(120);
    },

    e: v120,

    o(a129, a130) {
FuzzerInjectionPoint(123);
        return v120;
FuzzerInjectionPoint(124);
    },

    [255](a132) {
FuzzerInjectionPoint(126);
        v120 &= v120;
FuzzerInjectionPoint(127);
    },

    c: "pop",

    f: "pop",

    b: v120,

};
FuzzerInjectionPoint(132);
const v134 = typeof v113;
FuzzerInjectionPoint(133);
function f136() {
FuzzerInjectionPoint(134);
    for (let v137 = 0; v137 < 5; v137++) {
FuzzerInjectionPoint(135);
        const v140 = new Date("HJm");
FuzzerInjectionPoint(136);
        v140?.getHours;
FuzzerInjectionPoint(137);
        function f142() {
FuzzerInjectionPoint(138);
            return v140;
FuzzerInjectionPoint(139);
        }
FuzzerInjectionPoint(140);
        try { ("bigint").split(Float32Array, 129n); } catch (e) {}
FuzzerInjectionPoint(141);
    }
FuzzerInjectionPoint(142);
}
FuzzerInjectionPoint(143);
function f147() {
FuzzerInjectionPoint(144);
    for (let v148 = 0; v148 < 5; v148++) {
FuzzerInjectionPoint(145);
    }
FuzzerInjectionPoint(146);
}
FuzzerInjectionPoint(147);
v134 === "bigint";
FuzzerInjectionPoint(148);
v108.buffer &= 732;
FuzzerInjectionPoint(149);
v109 |= v109;
FuzzerInjectionPoint(150);
127 !== 127;
FuzzerInjectionPoint(151);
Int16Array.a = Int16Array;
FuzzerInjectionPoint(152);
new Int16Array(127);
FuzzerInjectionPoint(153);
v108.length >>= 127;
FuzzerInjectionPoint(154);
function f160() {
FuzzerInjectionPoint(155);
}
FuzzerInjectionPoint(156);
function f161(a162) {
FuzzerInjectionPoint(157);
    const v163 = {};
FuzzerInjectionPoint(158);
}
FuzzerInjectionPoint(159);
function f164() {
FuzzerInjectionPoint(160);
}
FuzzerInjectionPoint(161);
const v165 = [4096,13,1024,129,1199911847,10,-11,9];
FuzzerInjectionPoint(162);
const v168 = new Proxy(v165, {});
FuzzerInjectionPoint(163);
let v169;
FuzzerInjectionPoint(164);
try { v169 = v168.pop(); } catch (e) {}
FuzzerInjectionPoint(165);
v169 ?? v169;