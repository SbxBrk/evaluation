
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [1.2119308678483005e+307];
FuzzerInjectionPoint(2);
const v1 = [3.0,1000000.0,-767.526508528964,1.6030560811046075e+308,-3.830061854697292e+307,1e-15,0.30951045836820834,0.7951970127141191,-2.220446049250313e-16];
FuzzerInjectionPoint(3);
[1.0,1.6891488702291728e+308,-1e-15];
FuzzerInjectionPoint(4);
new Date(-10028);
FuzzerInjectionPoint(5);
class C9 {

}
FuzzerInjectionPoint(7);
class C10 extends C9 {

    static ["d"];

}
FuzzerInjectionPoint(10);
const v16 = {

    ...Date,

    e: C10,

    ["a"](a12, a13, a14, a15) {
FuzzerInjectionPoint(14);
    },

};
FuzzerInjectionPoint(16);
v16.e;
FuzzerInjectionPoint(17);
const v19 = new Float64Array(128);
FuzzerInjectionPoint(18);
v19[72];
FuzzerInjectionPoint(19);
const v23 = new Float64Array(256);
FuzzerInjectionPoint(20);
92 & 92;
FuzzerInjectionPoint(21);
const v27 = new Uint8Array(92);
FuzzerInjectionPoint(22);
let v28 = 129;
FuzzerInjectionPoint(23);
v28++;
FuzzerInjectionPoint(24);
var b = 160;
FuzzerInjectionPoint(25);
--b;
FuzzerInjectionPoint(26);
class C33 {

}
FuzzerInjectionPoint(28);
const v34 = new C33();
FuzzerInjectionPoint(29);
function f35(a36, a37) {
FuzzerInjectionPoint(30);
    a37.length;
FuzzerInjectionPoint(31);
    a36[16] = a36;
FuzzerInjectionPoint(32);
    a37[16];
FuzzerInjectionPoint(33);
    a37[16] = a37;
FuzzerInjectionPoint(34);
    a36[16] = a36;
FuzzerInjectionPoint(35);
    const v42 = {

        set e(a41) {
FuzzerInjectionPoint(37);
        },

        [a36]: v34,

    };
FuzzerInjectionPoint(40);
    v42.h = v42;
FuzzerInjectionPoint(41);
    return v42;
FuzzerInjectionPoint(42);
}
FuzzerInjectionPoint(43);
2 * 2;
FuzzerInjectionPoint(44);
class C47 {

}
FuzzerInjectionPoint(46);
const v48 = C47?.toString;
FuzzerInjectionPoint(47);
try { new v48(); } catch (e) {}
FuzzerInjectionPoint(48);
try { new BigUint64Array(v0, v1, v1); } catch (e) {}
FuzzerInjectionPoint(49);
new BigInt64Array(2);
FuzzerInjectionPoint(50);
const v55 = [0.2577902317551829,1000000000000.0,-0.0];
FuzzerInjectionPoint(51);
function F56(a58, a59, a60) {
FuzzerInjectionPoint(52);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(53);
    a58.toString().toLocaleUpperCase(this);
FuzzerInjectionPoint(54);
}
FuzzerInjectionPoint(55);
const v63 = new F56(v55);
FuzzerInjectionPoint(56);
const t55 = v63.constructor;
FuzzerInjectionPoint(57);
new t55(F56);
FuzzerInjectionPoint(58);
~4;
FuzzerInjectionPoint(59);
new Uint8Array(4);
FuzzerInjectionPoint(60);
[Uint16Array,4,Uint16Array,Uint16Array];
FuzzerInjectionPoint(61);
[BigInt64Array,Uint16Array,v28];
FuzzerInjectionPoint(62);
Array(Array);
FuzzerInjectionPoint(63);
try { constructor.bind(v19); } catch (e) {}
FuzzerInjectionPoint(64);
const t63 = constructor().load;
FuzzerInjectionPoint(65);
const v79 = t63();
FuzzerInjectionPoint(66);
v79 ?? v79;
FuzzerInjectionPoint(67);
new Float32Array([-5.0,0.37698796410260504,-1000000000.0,-1.7976931348623157e+308,712.7951646351485,-2.0,-4.432789521135443]);
FuzzerInjectionPoint(68);
const v88 = new Uint8ClampedArray(5);
FuzzerInjectionPoint(69);
try { Float64Array.from(v27); } catch (e) {}
FuzzerInjectionPoint(70);
new Float64Array(257);
FuzzerInjectionPoint(71);
const v94 = new Map();
FuzzerInjectionPoint(72);
try { v94.has(Uint16Array); } catch (e) {}
FuzzerInjectionPoint(73);
class C97 {

}
FuzzerInjectionPoint(75);
try { C97.bind(v23); } catch (e) {}
FuzzerInjectionPoint(76);
let v99 = 3127;
FuzzerInjectionPoint(77);
v99--;
FuzzerInjectionPoint(78);
const v102 = new Uint32Array(v99);
FuzzerInjectionPoint(79);
function f104() {
FuzzerInjectionPoint(80);
    return v102;
FuzzerInjectionPoint(81);
}
FuzzerInjectionPoint(82);
[BigInt64Array,f104,...BigInt64Array] = f104();
FuzzerInjectionPoint(83);
const v107 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

    0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

    0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

    0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

    0x01, 0x00,

])));
FuzzerInjectionPoint(89);
const v136 = {

    m(a109, a110) {
FuzzerInjectionPoint(91);
        try { a110.propertyIsEnumerable(2); } catch (e) {}
FuzzerInjectionPoint(92);
        let v115 = 58;
FuzzerInjectionPoint(93);
        v115++;
FuzzerInjectionPoint(94);
        function f119(a120, a121, a122) {
FuzzerInjectionPoint(95);
            try { a120.findLastIndex(85); } catch (e) {}
FuzzerInjectionPoint(96);
            a121 >> a121;
FuzzerInjectionPoint(97);
            const v131 = {

                [a120](a126, a127) {
FuzzerInjectionPoint(99);
                },

                p(a129, a130) {
FuzzerInjectionPoint(101);
                },

                __proto__: BigInt64Array,

                b: a121,

                maxByteLength: 85,

            };
FuzzerInjectionPoint(106);
            let v132;
FuzzerInjectionPoint(107);
            try { v132 = v131.includes(v131); } catch (e) {}
FuzzerInjectionPoint(108);
            !v132;
FuzzerInjectionPoint(109);
            return a122;
FuzzerInjectionPoint(110);
        }
FuzzerInjectionPoint(111);
        const v134 = f119(BigInt64Array, v115, 85);
FuzzerInjectionPoint(112);
        v134 >> v134;
FuzzerInjectionPoint(113);
    },

};
FuzzerInjectionPoint(115);
v136.m(v136, v136, v136, v136, v136);
FuzzerInjectionPoint(116);
const v138 = new Array(0);
FuzzerInjectionPoint(117);
try { v138.fill(v138); } catch (e) {}
FuzzerInjectionPoint(118);
class C140 {

    #h = Array;

    #a;

    static h;

    constructor(a142, a143) {
FuzzerInjectionPoint(123);
        function f144() {
FuzzerInjectionPoint(124);
            Object.defineProperty(Array(), 64, { value: Uint8ClampedArray });
FuzzerInjectionPoint(125);
            class C146 {

                static {
FuzzerInjectionPoint(127);
                    eval("");
FuzzerInjectionPoint(128);
                }

            }
FuzzerInjectionPoint(130);
            typeof f144;
FuzzerInjectionPoint(131);
            function f152() {
FuzzerInjectionPoint(132);
                class C153 {

                    static {
FuzzerInjectionPoint(134);
                    }

                }
FuzzerInjectionPoint(136);
                C153.__proto__;
FuzzerInjectionPoint(137);
                return 9;
FuzzerInjectionPoint(138);
            }
FuzzerInjectionPoint(139);
            class C158 extends f152 {

            }
FuzzerInjectionPoint(141);
        }
FuzzerInjectionPoint(142);
        const v159 = {};
FuzzerInjectionPoint(143);
        for (let v160 = 0; v160 < 73; v160++) {
FuzzerInjectionPoint(144);
        }
FuzzerInjectionPoint(145);
        const v172 = {

            ...v88,

            d: f144,

            set d(a162) {
FuzzerInjectionPoint(149);
                switch ({}) {

                }
FuzzerInjectionPoint(151);
            },

            m(a165, a166) {
FuzzerInjectionPoint(153);
                let v169 = 1;
FuzzerInjectionPoint(154);
                v169--;
FuzzerInjectionPoint(155);
                Math.atan2(9007199254740991, v169);
FuzzerInjectionPoint(156);
            },

        };
FuzzerInjectionPoint(158);
        Object.defineProperty(v138, "b", { get: Array, set: Array });
FuzzerInjectionPoint(159);
        const v174 = Symbol.iterator;
FuzzerInjectionPoint(160);
        const v248 = {

            [v174]() {
FuzzerInjectionPoint(162);
                new Uint8Array(2943);
FuzzerInjectionPoint(163);
                class C182 {

                    165;

                    constructor(a184, a185) {
FuzzerInjectionPoint(166);
                        this[165];
FuzzerInjectionPoint(167);
                        Symbol.toStringTag;
FuzzerInjectionPoint(168);
                        new Uint16Array(9);
FuzzerInjectionPoint(169);
                        function F192() {
FuzzerInjectionPoint(170);
                            if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(171);
                        }
FuzzerInjectionPoint(172);
                        new F192();
FuzzerInjectionPoint(173);
                        if (a184) {
FuzzerInjectionPoint(174);
                            const v197 = {};
FuzzerInjectionPoint(175);
                        } else {
FuzzerInjectionPoint(176);
                            this.toJSON();
FuzzerInjectionPoint(177);
                        }
FuzzerInjectionPoint(178);
                    }

                    static n(a200, a201) {
FuzzerInjectionPoint(180);
                    }

                }
FuzzerInjectionPoint(182);
                class C216 {

                    static {
FuzzerInjectionPoint(184);
                        const v218 = {};
FuzzerInjectionPoint(185);
                    }

                    static g;

                }
FuzzerInjectionPoint(188);
                new C216();
FuzzerInjectionPoint(189);
                ["63515",f144("undefined"),f144];
FuzzerInjectionPoint(190);
                const v227 = {

                    next() {
FuzzerInjectionPoint(192);
                        function f225() {
FuzzerInjectionPoint(193);
                        }
FuzzerInjectionPoint(194);
                        const v226 = {};
FuzzerInjectionPoint(195);
                    },

                };
FuzzerInjectionPoint(197);
            },

            set e(a229) {
FuzzerInjectionPoint(199);
                function f231(a232, a233) {
FuzzerInjectionPoint(200);
                    return {};
FuzzerInjectionPoint(201);
                }
FuzzerInjectionPoint(202);
                const v235 = f231(16, 92);
FuzzerInjectionPoint(203);
                function F236(a238, a239, a240, a241) {
FuzzerInjectionPoint(204);
                    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(205);
                    const v242 = this.constructor;
FuzzerInjectionPoint(206);
                    try { new v242(v235, v235, a238, a240); } catch (e) {}
FuzzerInjectionPoint(207);
                    F236[10491] = a238;
FuzzerInjectionPoint(208);
                    a240 >>> a240;
FuzzerInjectionPoint(209);
                    a241[10491] = a241;
FuzzerInjectionPoint(210);
                    this.g = a239;
FuzzerInjectionPoint(211);
                    this.f = a240;
FuzzerInjectionPoint(212);
                    this.e = a241;
FuzzerInjectionPoint(213);
                }
FuzzerInjectionPoint(214);
                while (0 < 4) {
FuzzerInjectionPoint(215);
                    a229?.h;
FuzzerInjectionPoint(216);
                }
FuzzerInjectionPoint(217);
            },

        };
FuzzerInjectionPoint(219);
        function f250(a251) {
FuzzerInjectionPoint(220);
            return f250;
FuzzerInjectionPoint(221);
        }
FuzzerInjectionPoint(222);
        function f252() {
FuzzerInjectionPoint(223);
        }
FuzzerInjectionPoint(224);
    }

    b;

    [3127];

    m() {
FuzzerInjectionPoint(228);
    }

    #d = v138;

}
FuzzerInjectionPoint(231);
C140.prototype = C140;
FuzzerInjectionPoint(232);
const v257 = 255 & [-1000.0,-2.220446049250313e-16,0.6887866808183691,-1000000000000.0,-1000000000000.0];
FuzzerInjectionPoint(233);
v257 > v257;