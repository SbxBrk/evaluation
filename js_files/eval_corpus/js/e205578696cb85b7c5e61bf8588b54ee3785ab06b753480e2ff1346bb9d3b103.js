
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
new C9(1024n, 1024n, -29708n);
FuzzerInjectionPoint(35);
const v31 = new C9(F0, 1024n, -29708n);
FuzzerInjectionPoint(36);
function F32(a34, a35, a36, a37) {
FuzzerInjectionPoint(37);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(38);
    this.d = a36;
FuzzerInjectionPoint(39);
    this.f = a37;
FuzzerInjectionPoint(40);
    this.b = a34;
FuzzerInjectionPoint(41);
}
FuzzerInjectionPoint(42);
const v38 = new F32(-65536n, v3, -29708n, v3);
FuzzerInjectionPoint(43);
new F32(-29708n, v29, 1024n, v5);
FuzzerInjectionPoint(44);
new F32(-29708n, v3, -29708n, v4);
FuzzerInjectionPoint(45);
const v41 = /(?:ab)?/mdvgy;
FuzzerInjectionPoint(46);
const v42 = /(bW)/uds;
FuzzerInjectionPoint(47);
const v43 = /05[\xf0\x9f\x92\xa9-\xf4\x8f\xbf\xbf](?<!a)a\s+/ug;
FuzzerInjectionPoint(48);
function F44(a46) {
FuzzerInjectionPoint(49);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(50);
    function f47(a48) {
FuzzerInjectionPoint(51);
        delete this[v43];
FuzzerInjectionPoint(52);
    }
FuzzerInjectionPoint(53);
    Object.defineProperty(this, "f", { configurable: true, set: f47 });
FuzzerInjectionPoint(54);
    this.f = a46;
FuzzerInjectionPoint(55);
    this.h = v41;
FuzzerInjectionPoint(56);
    this.c = a46;
FuzzerInjectionPoint(57);
}
FuzzerInjectionPoint(58);
const v50 = new F44(v42);
FuzzerInjectionPoint(59);
new F44(v42);
FuzzerInjectionPoint(60);
const v52 = new F44(v42);
FuzzerInjectionPoint(61);
class C56 {

    static p(a58, a59) {
FuzzerInjectionPoint(63);
        a59 = a58;
FuzzerInjectionPoint(64);
        return this;
FuzzerInjectionPoint(65);
    }

    static n(a61, a62) {
FuzzerInjectionPoint(67);
        class C63 extends F44 {

            #a = v50;

            [v52] = a61;

            static #g = this;

        }
FuzzerInjectionPoint(72);
        new C63();
FuzzerInjectionPoint(73);
        new C63();
FuzzerInjectionPoint(74);
        new C63();
FuzzerInjectionPoint(75);
        return v50;
FuzzerInjectionPoint(76);
    }

}
FuzzerInjectionPoint(78);
const v67 = new C56();
FuzzerInjectionPoint(79);
new C56();
FuzzerInjectionPoint(80);
new C56(v31, v38);
FuzzerInjectionPoint(81);
new Int8Array(1347059901);
FuzzerInjectionPoint(82);
const v75 = new Uint32Array(3127);
FuzzerInjectionPoint(83);
const v78 = new BigInt64Array(2455);
FuzzerInjectionPoint(84);
function f79() {
FuzzerInjectionPoint(85);
    return v75;
FuzzerInjectionPoint(86);
}
FuzzerInjectionPoint(87);
function f80(a81, a82, a83, a84) {
FuzzerInjectionPoint(88);
    const v99 = {

        get g() {
FuzzerInjectionPoint(90);
            const t0 = {};
FuzzerInjectionPoint(91);
            t0.h = v67;
FuzzerInjectionPoint(92);
            const v88 = {};
FuzzerInjectionPoint(93);
            v88.h = v67;
FuzzerInjectionPoint(94);
            v88.c = this;
FuzzerInjectionPoint(95);
            const v89 = {};
FuzzerInjectionPoint(96);
            v89.h = v67;
FuzzerInjectionPoint(97);
            v89.c = this;
FuzzerInjectionPoint(98);
            v89.f = C56;
FuzzerInjectionPoint(99);
            const v90 = {};
FuzzerInjectionPoint(100);
            v90.EPSILON = v67;
FuzzerInjectionPoint(101);
            v90.c = this;
FuzzerInjectionPoint(102);
            v90.b = this;
FuzzerInjectionPoint(103);
            const v93 = 3 || 3;
FuzzerInjectionPoint(104);
            !this;
FuzzerInjectionPoint(105);
            Math.sqrt(Uint32Array);
FuzzerInjectionPoint(106);
            6 >>> 3;
FuzzerInjectionPoint(107);
            Math.log(6);
FuzzerInjectionPoint(108);
            return v93 << v93;
FuzzerInjectionPoint(109);
        },

    };
FuzzerInjectionPoint(111);
    return v99;
FuzzerInjectionPoint(112);
}
FuzzerInjectionPoint(113);
let v100 = f80(1347059901, 1347059901, v78, v75);
FuzzerInjectionPoint(114);
f80(2455, 3127, BigInt64Array, v100);
FuzzerInjectionPoint(115);
f80(3127, 1347059901, f80, 2455);
FuzzerInjectionPoint(116);
const v103 = f79();
FuzzerInjectionPoint(117);
%PrepareFunctionForOptimization(f79);
FuzzerInjectionPoint(118);
f79();
FuzzerInjectionPoint(119);
const v105 = f79();
FuzzerInjectionPoint(120);
%OptimizeMaglevOnNextCall(f79);
FuzzerInjectionPoint(121);
let v106 = f79();
FuzzerInjectionPoint(122);
[v100,v106,...BigInt64Array] = v103;
FuzzerInjectionPoint(123);
new Uint32Array(v105, 2455, v106);
FuzzerInjectionPoint(124);
new Date();