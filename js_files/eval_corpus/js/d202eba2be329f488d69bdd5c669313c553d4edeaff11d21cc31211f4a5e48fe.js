
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Set();
FuzzerInjectionPoint(2);
function f2() {
FuzzerInjectionPoint(3);
    return v1;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
new BigInt64Array(7);
FuzzerInjectionPoint(6);
new BigUint64Array(1);
FuzzerInjectionPoint(7);
new Float64Array(1738);
FuzzerInjectionPoint(8);
const v12 = /2o\P{Any}ba*b?/udy;
FuzzerInjectionPoint(9);
let v13 = 10;
FuzzerInjectionPoint(10);
-v13;
FuzzerInjectionPoint(11);
function f16(a17) {
FuzzerInjectionPoint(12);
    function f20(a21, a22, a23) {
FuzzerInjectionPoint(13);
        const v28 = {

            9: -62202n,

            b: a21,

            p(a25, a26, a27) {
FuzzerInjectionPoint(17);
                return a26;
FuzzerInjectionPoint(18);
            },

        };
FuzzerInjectionPoint(20);
        return -62202n;
FuzzerInjectionPoint(21);
    }
FuzzerInjectionPoint(22);
    f20(-2147483647, f20(-2147483647), -62202n);
FuzzerInjectionPoint(23);
}
FuzzerInjectionPoint(24);
let v31 = /5a{0,1}?/ugiy;
FuzzerInjectionPoint(25);
class C32 {

}
FuzzerInjectionPoint(27);
/gpy7QS?/udgiy;
FuzzerInjectionPoint(28);
let v34 = 0;
FuzzerInjectionPoint(29);
while (v34 < 0) {
FuzzerInjectionPoint(30);
    C32 *= C32;
FuzzerInjectionPoint(31);
    [Float64Array,v31,,...v13] = C32;
FuzzerInjectionPoint(32);
    [-2147483648,-9007199254740992,-4,1167961859,-134611763,128,16,1577,1609643088,7];
FuzzerInjectionPoint(33);
    v34++;
FuzzerInjectionPoint(34);
}
FuzzerInjectionPoint(35);
const v42 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

    0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x0E,

    0x02, 0x60, 0x06, 0x7D, 0x7E, 0x7E, 0x7E, 0x7D, 0x7E, 0x00,

    0x60, 0x01, 0x7C, 0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00,

    0x05, 0x03, 0x01, 0x04, 0x07, 0x0D, 0x05, 0x02, 0x00, 0x00,

    0x00, 0x01, 0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01,

    0x00, 0x0A, 0x01, 0x00,

])));
FuzzerInjectionPoint(43);
v42.exports;
FuzzerInjectionPoint(44);
function F45(a47, a48) {
FuzzerInjectionPoint(45);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(46);
    this.a = v31;
FuzzerInjectionPoint(47);
}
FuzzerInjectionPoint(48);
const v50 = new F45(v12);
FuzzerInjectionPoint(49);
new F45(v12, v50);
FuzzerInjectionPoint(50);
new F45(v12);
FuzzerInjectionPoint(51);
class C53 {

}
FuzzerInjectionPoint(53);
function f55(a56) {
FuzzerInjectionPoint(54);
    const v57 = a56 >>> a56;
FuzzerInjectionPoint(55);
    const v60 = {

        f: a56,

        [-4294967295](a59) {
FuzzerInjectionPoint(58);
        },

    };
FuzzerInjectionPoint(60);
    v60[65536] = v57;
FuzzerInjectionPoint(61);
    return v60;
FuzzerInjectionPoint(62);
}
FuzzerInjectionPoint(63);
f55();
FuzzerInjectionPoint(64);
f55();
FuzzerInjectionPoint(65);
const v66 = [5.0,1.086302118340775e+308,-4.0,1000000000.0,NaN,-8.028061503276937e+307];
FuzzerInjectionPoint(66);
const v70 = new Int16Array(10);
FuzzerInjectionPoint(67);
[65537,5115,2147483647,64,-256,-9223372036854775807,-268435456,0];
FuzzerInjectionPoint(68);
[536870912,1979792005,-1024];
FuzzerInjectionPoint(69);
const v78 = [43680,-536870912,4294967297,9332,9223372036854775807,-9223372036854775808,-9,43727,1175231882];
FuzzerInjectionPoint(70);
const v79 = [-58284,14,-1073741824,7947,-1,255];
FuzzerInjectionPoint(71);
class C80 {

    9 = 4294967295n;

    static 9 = v79;

}
FuzzerInjectionPoint(75);
const v81 = %WasmArray();
FuzzerInjectionPoint(76);
let v82;
FuzzerInjectionPoint(77);
try { v82 = v79.toSpliced(C80, ...v78, ...4294967295n, v81); } catch (e) {}
FuzzerInjectionPoint(78);
function f83() {
FuzzerInjectionPoint(79);
}
FuzzerInjectionPoint(80);
function f84() {
FuzzerInjectionPoint(81);
    return f83;
FuzzerInjectionPoint(82);
}
FuzzerInjectionPoint(83);
const v85 = [f83];
FuzzerInjectionPoint(84);
class C86 extends f84 {

    static {
FuzzerInjectionPoint(86);
    }

    get h() {
FuzzerInjectionPoint(88);
        const v92 = %WasmArray();
FuzzerInjectionPoint(89);
        f83(Math, Math, this, C86);
FuzzerInjectionPoint(90);
        const v99 = Math.asin(f83);
FuzzerInjectionPoint(91);
        Object.defineProperty(this, 9, { configurable: true, enumerable: true, value: 15 });
FuzzerInjectionPoint(92);
        return v99;
FuzzerInjectionPoint(93);
        super.c = this;
FuzzerInjectionPoint(94);
        f83();
FuzzerInjectionPoint(95);
        Math.cosh();
FuzzerInjectionPoint(96);
        return 2147483647;
FuzzerInjectionPoint(97);
    }

}
FuzzerInjectionPoint(99);
new C86();
FuzzerInjectionPoint(100);
function F104(a106, a107, a108) {
FuzzerInjectionPoint(101);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(102);
    this.c = v82;
FuzzerInjectionPoint(103);
}
FuzzerInjectionPoint(104);
const v109 = new Int8Array(1293);
FuzzerInjectionPoint(105);
const v115 = {};
FuzzerInjectionPoint(106);
class C116 {

    m(a118, a119) {
FuzzerInjectionPoint(108);
    }

}
FuzzerInjectionPoint(110);
const v125 = new Proxy(Int16Array, C116);
FuzzerInjectionPoint(111);
v125.of();
FuzzerInjectionPoint(112);
function f127(a128, a129) {
FuzzerInjectionPoint(113);
    const v137 = {

        d: a128,

        10: v66,

        ...v85,

        [4294967295n](a131, a132, a133, a134) {
FuzzerInjectionPoint(118);
            /A(?:ab)|cde(ab|cde)(?=)/musi;
FuzzerInjectionPoint(119);
            /[\0]/mdvsgiy;
FuzzerInjectionPoint(120);
        },

        a: 1137335585n,

        4: C32,

        a: "536870887",

        f: a129,

        e: "function",

    };
FuzzerInjectionPoint(127);
    return v137;
FuzzerInjectionPoint(128);
}
FuzzerInjectionPoint(129);
f127();
FuzzerInjectionPoint(130);
f127();
FuzzerInjectionPoint(131);
new Int32Array(10);
FuzzerInjectionPoint(132);
for (let i = 0; i < 100; i++) {
FuzzerInjectionPoint(133);
    0 < 3;
FuzzerInjectionPoint(134);
    v70.byteOffset = 5;
FuzzerInjectionPoint(135);
    try {
FuzzerInjectionPoint(136);
        v109.join("undefined");
FuzzerInjectionPoint(137);
    } catch(e148) {
FuzzerInjectionPoint(138);
        const t144 = /()7/dvsgi;
FuzzerInjectionPoint(139);
        t144[268435439] ??= 0;
FuzzerInjectionPoint(140);
        function f151(a152) {
FuzzerInjectionPoint(141);
            return Float64Array;
FuzzerInjectionPoint(142);
        }
FuzzerInjectionPoint(143);
    }
FuzzerInjectionPoint(144);
}