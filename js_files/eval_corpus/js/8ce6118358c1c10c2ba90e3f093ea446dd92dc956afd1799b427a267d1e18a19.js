
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C3 {

}
FuzzerInjectionPoint(3);
class C4 extends C3 {

}
FuzzerInjectionPoint(5);
const v5 = { e: C4 };
FuzzerInjectionPoint(6);
const v11 = Symbol.toPrimitive;
FuzzerInjectionPoint(7);
function F12(a14) {
FuzzerInjectionPoint(8);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
class C15 extends F12 {

}
FuzzerInjectionPoint(12);
const v17 = new Float32Array();
FuzzerInjectionPoint(13);
const v20 = new Uint8ClampedArray(4096);
FuzzerInjectionPoint(14);
new Float32Array(F12, ...v20, 4096, C15, ...v17);
FuzzerInjectionPoint(15);
const v38 = {

    [v11]() {
FuzzerInjectionPoint(17);
        function f24() {
FuzzerInjectionPoint(18);
            for (let v25 = 0; v25 < 5; v25++) {
FuzzerInjectionPoint(19);
                function f26(a27, a28) {
FuzzerInjectionPoint(20);
                    function f29() {
FuzzerInjectionPoint(21);
                        return f24;
FuzzerInjectionPoint(22);
                    }
FuzzerInjectionPoint(23);
                    f29.length = f29;
FuzzerInjectionPoint(24);
                    return f26;
FuzzerInjectionPoint(25);
                }
FuzzerInjectionPoint(26);
                f26();
FuzzerInjectionPoint(27);
                Math << Math;
FuzzerInjectionPoint(28);
            }
FuzzerInjectionPoint(29);
            return f24;
FuzzerInjectionPoint(30);
        }
FuzzerInjectionPoint(31);
        f24();
FuzzerInjectionPoint(32);
        f24();
FuzzerInjectionPoint(33);
        f24();
FuzzerInjectionPoint(34);
        return 2147483647;
FuzzerInjectionPoint(35);
    },

};
FuzzerInjectionPoint(37);
class C39 {

    constructor(a41, a42, a43, a44) {
FuzzerInjectionPoint(39);
        BigUint64Array.__proto__ = this;
FuzzerInjectionPoint(40);
        return Symbol;
FuzzerInjectionPoint(41);
        arguments[1073741824] = arguments;
FuzzerInjectionPoint(42);
    }

}
FuzzerInjectionPoint(44);
function f49() {
FuzzerInjectionPoint(45);
    function f50(a51) {
FuzzerInjectionPoint(46);
        return f49;
FuzzerInjectionPoint(47);
    }
FuzzerInjectionPoint(48);
    function f52() {
FuzzerInjectionPoint(49);
    }
FuzzerInjectionPoint(50);
    class C53 {

    }
FuzzerInjectionPoint(52);
    function f54(a55, a56) {
FuzzerInjectionPoint(53);
        a55 + a55;
FuzzerInjectionPoint(54);
        a55 ?? a55;
FuzzerInjectionPoint(55);
        const v59 = a56 ?? a56;
FuzzerInjectionPoint(56);
        -v59;
FuzzerInjectionPoint(57);
        v59 / v59;
FuzzerInjectionPoint(58);
        const v62 = { [a55]: a55, b: C53 };
FuzzerInjectionPoint(59);
        v62[0] = v62;
FuzzerInjectionPoint(60);
        try { v62(); } catch (e) {}
FuzzerInjectionPoint(61);
    }
FuzzerInjectionPoint(62);
    f50.length;
FuzzerInjectionPoint(63);
    function f65(a66) {
FuzzerInjectionPoint(64);
        return f50;
FuzzerInjectionPoint(65);
    }
FuzzerInjectionPoint(66);
    function f67(a68, a69, a70) {
FuzzerInjectionPoint(67);
        f65 * 23588;
FuzzerInjectionPoint(68);
        return a68;
FuzzerInjectionPoint(69);
    }
FuzzerInjectionPoint(70);
    return f65;
FuzzerInjectionPoint(71);
}
FuzzerInjectionPoint(72);
const v73 = new Int32Array();
FuzzerInjectionPoint(73);
[4,3785,255,255];
FuzzerInjectionPoint(74);
const v77 = {};
FuzzerInjectionPoint(75);
function f78(a79, a80, a81) {
FuzzerInjectionPoint(76);
    const v84 = ~0.3617760400680782;
FuzzerInjectionPoint(77);
    const v85 = v84 || a80;
FuzzerInjectionPoint(78);
    Math.log1p(v84);
FuzzerInjectionPoint(79);
    0.3617760400680782 | v85;
FuzzerInjectionPoint(80);
    return f78;
FuzzerInjectionPoint(81);
}
FuzzerInjectionPoint(82);
[Uint8Array,v73,3345,3345,3785];
FuzzerInjectionPoint(83);
[v73,4,Float64Array,Uint8Array];
FuzzerInjectionPoint(84);
if (!(Uint8Array == Symbol)) {
FuzzerInjectionPoint(85);
    0.35970482572805473 + 0.35970482572805473;
FuzzerInjectionPoint(86);
    Float32Array[11] = Float32Array;
FuzzerInjectionPoint(87);
    const v94 = [-2.220446049250313e-16,3.370178617236892,351.5120790226979];
FuzzerInjectionPoint(88);
    const v95 = [-Infinity,8.72776997471745e+307,3.0];
FuzzerInjectionPoint(89);
    const v96 = [v95,v94,v95];
FuzzerInjectionPoint(90);
    [v94,v94,v96,v95,v96];
FuzzerInjectionPoint(91);
    const t89 = [-4096,6,977938630,35991,536870887];
FuzzerInjectionPoint(92);
    t89[7] = -9007199254740992;
FuzzerInjectionPoint(93);
    const v101 = [197860115,57842,-14459,-16,1401784937,9223372036854775807,4,32684];
FuzzerInjectionPoint(94);
    [-4096,6,977938630,35991,536870887];
FuzzerInjectionPoint(95);
    class C103 {

        constructor() {
FuzzerInjectionPoint(97);
        }

    }
FuzzerInjectionPoint(99);
    for (let v105 = 0; v105 < 32; v105++) {
FuzzerInjectionPoint(100);
        function f107() {
FuzzerInjectionPoint(101);
            const v108 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(102);
            for (let v109 = 0; v109 < 5; v109++) {
FuzzerInjectionPoint(103);
                v109 & v109;
FuzzerInjectionPoint(104);
                const v111 = v108 != v108;
FuzzerInjectionPoint(105);
                v111 || v111;
FuzzerInjectionPoint(106);
            }
FuzzerInjectionPoint(107);
        }
FuzzerInjectionPoint(108);
        const v114 = {};
FuzzerInjectionPoint(109);
        new BigInt64Array(9);
FuzzerInjectionPoint(110);
        Array();
FuzzerInjectionPoint(111);
        class C120 {

            ["p"] = "p";

            constructor(a122, a123) {
FuzzerInjectionPoint(114);
                function F124(a126, a127, a128) {
FuzzerInjectionPoint(115);
                    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(116);
                    this.d = a128;
FuzzerInjectionPoint(117);
                }
FuzzerInjectionPoint(118);
                const v129 = new F124(3785);
FuzzerInjectionPoint(119);
                ("message").match();
FuzzerInjectionPoint(120);
                constructor();
FuzzerInjectionPoint(121);
                class C134 {

                }
FuzzerInjectionPoint(123);
                F124(a122, v105, v129);
FuzzerInjectionPoint(124);
            }

        }
FuzzerInjectionPoint(126);
        v101[v105] = v105;
FuzzerInjectionPoint(127);
    }
FuzzerInjectionPoint(128);
    new Uint8Array(255);
FuzzerInjectionPoint(129);
    new BigUint64Array(256);
FuzzerInjectionPoint(130);
}
FuzzerInjectionPoint(131);
function f143(a144) {
FuzzerInjectionPoint(132);
}
FuzzerInjectionPoint(133);
class C145 extends f143 {

    static f = Float64Array;

}
FuzzerInjectionPoint(136);
function f146(a147, a148) {
FuzzerInjectionPoint(137);
}
FuzzerInjectionPoint(138);
class C151 {

}
FuzzerInjectionPoint(140);
let v152 = -663532.7850352083;
FuzzerInjectionPoint(141);
const v153 = v152++;
FuzzerInjectionPoint(142);
v153 * v153;