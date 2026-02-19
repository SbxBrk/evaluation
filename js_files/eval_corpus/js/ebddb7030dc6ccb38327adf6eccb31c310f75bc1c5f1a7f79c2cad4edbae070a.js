
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    this.g = -536870912;
FuzzerInjectionPoint(4);
    this.e = -536870912;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
const v3 = new F0();
FuzzerInjectionPoint(7);
const v4 = new F0();
FuzzerInjectionPoint(8);
const v5 = new F0();
FuzzerInjectionPoint(9);
class C9 extends F0 {

    static f = -65536n;

    static get PI() {
FuzzerInjectionPoint(12);
        let v11;
FuzzerInjectionPoint(13);
        try { v11 = v4.of(this, v3); } catch (e) {}
FuzzerInjectionPoint(14);
        F0 * this;
FuzzerInjectionPoint(15);
        return v11;
FuzzerInjectionPoint(16);
    }

    constructor(a14, a15, a16) {
FuzzerInjectionPoint(18);
        super();
FuzzerInjectionPoint(19);
        let v17;
FuzzerInjectionPoint(20);
        try { v17 = new a14(v5, a16, a16, -65536n, a16); } catch (e) {}
FuzzerInjectionPoint(21);
        try {
FuzzerInjectionPoint(22);
            super.toDateString(v17, -29708n);
FuzzerInjectionPoint(23);
            const v21 = new Float64Array(-9007199254740991);
FuzzerInjectionPoint(24);
            function f22(a23, a24) {
FuzzerInjectionPoint(25);
                return 536870888;
FuzzerInjectionPoint(26);
            }
FuzzerInjectionPoint(27);
            v21[Symbol.toPrimitive] = f22;
FuzzerInjectionPoint(28);
            v21[134] = v21;
FuzzerInjectionPoint(29);
        } catch(e28) {
FuzzerInjectionPoint(30);
        }
FuzzerInjectionPoint(31);
    }

}
FuzzerInjectionPoint(33);
const v29 = new C9(1024n, -65536n, -65536n);
FuzzerInjectionPoint(34);
const v30 = new C9(1024n, 1024n, -29708n);
FuzzerInjectionPoint(35);
const v31 = new C9(F0, 1024n, -29708n);
FuzzerInjectionPoint(36);
function F32(a34, a35, a36, a37) {
FuzzerInjectionPoint(37);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(38);
    this.f = -65536n;
FuzzerInjectionPoint(39);
    this.d = a36;
FuzzerInjectionPoint(40);
    this.f = a37;
FuzzerInjectionPoint(41);
    this.b = a34;
FuzzerInjectionPoint(42);
}
FuzzerInjectionPoint(43);
const v38 = new F32(-65536n, v3, -29708n, v3);
FuzzerInjectionPoint(44);
new F32(-29708n, v29, 1024n, v5);
FuzzerInjectionPoint(45);
const v40 = new F32(-29708n, v3, -29708n, v4);
FuzzerInjectionPoint(46);
const v41 = /(?:ab)?/mdvgy;
FuzzerInjectionPoint(47);
const v42 = /(bW)/uds;
FuzzerInjectionPoint(48);
const v43 = /05[\xf0\x9f\x92\xa9-\xf4\x8f\xbf\xbf](?<!a)a\s+/ug;
FuzzerInjectionPoint(49);
function f44() {
FuzzerInjectionPoint(50);
    let v45;
FuzzerInjectionPoint(51);
    try { v45 = v3.m(v30, F0, v3, F0, v29); } catch (e) {}
FuzzerInjectionPoint(52);
    Symbol = v40;
FuzzerInjectionPoint(53);
    return v45;
FuzzerInjectionPoint(54);
}
FuzzerInjectionPoint(55);
v43[Symbol.toPrimitive] = f44;
FuzzerInjectionPoint(56);
function F49(a51) {
FuzzerInjectionPoint(57);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(58);
    function f52(a53) {
FuzzerInjectionPoint(59);
        delete this[v43];
FuzzerInjectionPoint(60);
    }
FuzzerInjectionPoint(61);
    Object.defineProperty(this, "f", { configurable: true, set: f52 });
FuzzerInjectionPoint(62);
    this.f = a51;
FuzzerInjectionPoint(63);
    this.h = v41;
FuzzerInjectionPoint(64);
    this.c = a51;
FuzzerInjectionPoint(65);
}
FuzzerInjectionPoint(66);
const v55 = new F49(v42);
FuzzerInjectionPoint(67);
new F49(v42);
FuzzerInjectionPoint(68);
const v57 = new F49(v42);
FuzzerInjectionPoint(69);
class C61 {

    static p(a63, a64) {
FuzzerInjectionPoint(71);
        a64 = a63;
FuzzerInjectionPoint(72);
        return this;
FuzzerInjectionPoint(73);
    }

    static n(a66, a67) {
FuzzerInjectionPoint(75);
        class C68 extends F49 {

            #a = v55;

            [v57] = a66;

            static #g = this;

        }
FuzzerInjectionPoint(80);
        new C68();
FuzzerInjectionPoint(81);
        new C68();
FuzzerInjectionPoint(82);
        new C68();
FuzzerInjectionPoint(83);
        return v55;
FuzzerInjectionPoint(84);
    }

}
FuzzerInjectionPoint(86);
const v72 = new C61();
FuzzerInjectionPoint(87);
new C61();
FuzzerInjectionPoint(88);
new C61(v31, v38);
FuzzerInjectionPoint(89);
new Int8Array(1347059901);
FuzzerInjectionPoint(90);
const v80 = new Uint32Array(3127);
FuzzerInjectionPoint(91);
const v83 = new BigInt64Array(2455);
FuzzerInjectionPoint(92);
function f84() {
FuzzerInjectionPoint(93);
    return v80;
FuzzerInjectionPoint(94);
}
FuzzerInjectionPoint(95);
function f85(a86, a87, a88, a89) {
FuzzerInjectionPoint(96);
    const v104 = {

        get g() {
FuzzerInjectionPoint(98);
            const t0 = {};
FuzzerInjectionPoint(99);
            t0.h = v72;
FuzzerInjectionPoint(100);
            const v93 = {};
FuzzerInjectionPoint(101);
            v93.h = v72;
FuzzerInjectionPoint(102);
            v93.c = this;
FuzzerInjectionPoint(103);
            const v94 = {};
FuzzerInjectionPoint(104);
            v94.h = v72;
FuzzerInjectionPoint(105);
            v94.c = this;
FuzzerInjectionPoint(106);
            v94.f = C61;
FuzzerInjectionPoint(107);
            const v95 = {};
FuzzerInjectionPoint(108);
            v95.EPSILON = v72;
FuzzerInjectionPoint(109);
            v95.c = this;
FuzzerInjectionPoint(110);
            v95.b = this;
FuzzerInjectionPoint(111);
            const v98 = 3 || 3;
FuzzerInjectionPoint(112);
            !this;
FuzzerInjectionPoint(113);
            Math.sqrt(Uint32Array);
FuzzerInjectionPoint(114);
            6 >>> 3;
FuzzerInjectionPoint(115);
            Math.log(6);
FuzzerInjectionPoint(116);
            return v98 << v98;
FuzzerInjectionPoint(117);
        },

    };
FuzzerInjectionPoint(119);
    return v104;
FuzzerInjectionPoint(120);
}
FuzzerInjectionPoint(121);
let v105 = f85(1347059901, 1347059901, v83, v80);
FuzzerInjectionPoint(122);
f85(2455, 3127, BigInt64Array, v105);
FuzzerInjectionPoint(123);
f85(3127, 1347059901, f85, 2455);
FuzzerInjectionPoint(124);
const v108 = f84();
FuzzerInjectionPoint(125);
%PrepareFunctionForOptimization(f84);
FuzzerInjectionPoint(126);
f84();
FuzzerInjectionPoint(127);
const v110 = f84();
FuzzerInjectionPoint(128);
%OptimizeMaglevOnNextCall(f84);
FuzzerInjectionPoint(129);
let v111 = f84();
FuzzerInjectionPoint(130);
[v105,v111,...BigInt64Array] = v108;
FuzzerInjectionPoint(131);
new Uint32Array(v110, 2455, v111);
FuzzerInjectionPoint(132);
new Date();