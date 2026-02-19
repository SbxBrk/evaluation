
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C3 {

    a = 9.692143918148534e+307;

    static o(a5, a6) {
FuzzerInjectionPoint(4);
        try { this.n(this, a5, 9.692143918148534e+307); } catch (e) {}
FuzzerInjectionPoint(5);
        try { a5(a5, a6); } catch (e) {}
FuzzerInjectionPoint(6);
        const v12 = { execution: "sync", type: "minor" };
FuzzerInjectionPoint(7);
        gc();
FuzzerInjectionPoint(8);
        return 9.692143918148534e+307;
FuzzerInjectionPoint(9);
    }

}
FuzzerInjectionPoint(11);
new C3();
FuzzerInjectionPoint(12);
const v15 = new C3();
FuzzerInjectionPoint(13);
const v16 = new C3();
FuzzerInjectionPoint(14);
class C17 {

    #e;

    [v15] = -0.0;

    static #f;

}
FuzzerInjectionPoint(19);
new C17();
FuzzerInjectionPoint(20);
new C17();
FuzzerInjectionPoint(21);
new C17();
FuzzerInjectionPoint(22);
function F21() {
FuzzerInjectionPoint(23);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(24);
    this.g = -536870912;
FuzzerInjectionPoint(25);
    this.e = -536870912;
FuzzerInjectionPoint(26);
    [];
FuzzerInjectionPoint(27);
    let v25;
FuzzerInjectionPoint(28);
    try { v25 = C17(); } catch (e) {}
FuzzerInjectionPoint(29);
    try { v25(v16, v15, 9.692143918148534e+307); } catch (e) {}
FuzzerInjectionPoint(30);
    C3 = v25;
FuzzerInjectionPoint(31);
    let v28 = -1;
FuzzerInjectionPoint(32);
    const v29 = --C3;
FuzzerInjectionPoint(33);
    v28 / v28;
FuzzerInjectionPoint(34);
    --v28;
FuzzerInjectionPoint(35);
    const v32 = v29 >> -0.0;
FuzzerInjectionPoint(36);
    v32 / v32;
FuzzerInjectionPoint(37);
    Math.trunc();
FuzzerInjectionPoint(38);
}
FuzzerInjectionPoint(39);
const v35 = new F21();
FuzzerInjectionPoint(40);
const v36 = new F21();
FuzzerInjectionPoint(41);
const v37 = new F21();
FuzzerInjectionPoint(42);
class C41 extends F21 {

    static f = -65536n;

    static get PI() {
FuzzerInjectionPoint(45);
        let v43;
FuzzerInjectionPoint(46);
        try { v43 = v36.of(this, v35); } catch (e) {}
FuzzerInjectionPoint(47);
        F21 * this;
FuzzerInjectionPoint(48);
        return v43;
FuzzerInjectionPoint(49);
    }

    constructor(a46, a47, a48) {
FuzzerInjectionPoint(51);
        super();
FuzzerInjectionPoint(52);
        let v49;
FuzzerInjectionPoint(53);
        try { v49 = new a46(v37, a48, a48, -65536n, a48); } catch (e) {}
FuzzerInjectionPoint(54);
        try {
FuzzerInjectionPoint(55);
            super.toDateString(v49, -29708n);
FuzzerInjectionPoint(56);
            const v53 = new Float64Array(-9007199254740991);
FuzzerInjectionPoint(57);
            function f54(a55, a56) {
FuzzerInjectionPoint(58);
                return 536870888;
FuzzerInjectionPoint(59);
            }
FuzzerInjectionPoint(60);
            v53[Symbol.toPrimitive] = f54;
FuzzerInjectionPoint(61);
            v53[134] = v53;
FuzzerInjectionPoint(62);
        } catch(e60) {
FuzzerInjectionPoint(63);
        }
FuzzerInjectionPoint(64);
    }

}
FuzzerInjectionPoint(66);
const v61 = new C41(1024n, -65536n, -65536n);
FuzzerInjectionPoint(67);
new C41(1024n, 1024n, -29708n);
FuzzerInjectionPoint(68);
new C41(F21, 1024n, -29708n);
FuzzerInjectionPoint(69);
function F64(a66, a67, a68, a69) {
FuzzerInjectionPoint(70);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(71);
    this.d = a68;
FuzzerInjectionPoint(72);
    this.f = a69;
FuzzerInjectionPoint(73);
    this.b = a66;
FuzzerInjectionPoint(74);
}
FuzzerInjectionPoint(75);
new F64(-65536n, v35, -29708n, v35);
FuzzerInjectionPoint(76);
new F64(-29708n, v61, 1024n, v37);
FuzzerInjectionPoint(77);
new F64(-29708n, v35, -29708n, v36);
FuzzerInjectionPoint(78);
/(?:ab)?/mdvgy;
FuzzerInjectionPoint(79);
const v74 = /(bW)/uds;
FuzzerInjectionPoint(80);
const v75 = /05[\xf0\x9f\x92\xa9-\xf4\x8f\xbf\xbf](?<!a)a\s+/ug;
FuzzerInjectionPoint(81);
function F76(a78) {
FuzzerInjectionPoint(82);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(83);
    function f79(a80) {
FuzzerInjectionPoint(84);
        delete this[v75];
FuzzerInjectionPoint(85);
    }
FuzzerInjectionPoint(86);
    Object.defineProperty(this, "f", { configurable: true, set: f79 });
FuzzerInjectionPoint(87);
}
FuzzerInjectionPoint(88);
const v82 = new F76(v74);
FuzzerInjectionPoint(89);
new F76(v74);
FuzzerInjectionPoint(90);
const v84 = new F76(v74);
FuzzerInjectionPoint(91);
class C86 {

    static p(a88, a89) {
FuzzerInjectionPoint(93);
        a89 = a88;
FuzzerInjectionPoint(94);
        return this;
FuzzerInjectionPoint(95);
    }

    static n(a91, a92) {
FuzzerInjectionPoint(97);
        class C95 extends F76 {

            [v84] = a91;

        }
FuzzerInjectionPoint(100);
        new C95();
FuzzerInjectionPoint(101);
        return v82;
FuzzerInjectionPoint(102);
    }

}
FuzzerInjectionPoint(104);
const v97 = new C86();
FuzzerInjectionPoint(105);
new C86();
FuzzerInjectionPoint(106);
new Int8Array(1347059901);
FuzzerInjectionPoint(107);
const v104 = new Uint32Array(3127);
FuzzerInjectionPoint(108);
const v107 = new BigInt64Array(2455);
FuzzerInjectionPoint(109);
function f108() {
FuzzerInjectionPoint(110);
    return v104;
FuzzerInjectionPoint(111);
}
FuzzerInjectionPoint(112);
function f109(a110, a111, a112, a113) {
FuzzerInjectionPoint(113);
    const v128 = {

        get g() {
FuzzerInjectionPoint(115);
            class C115 {

                #g = 1347059901;

            }
FuzzerInjectionPoint(118);
            new C115();
FuzzerInjectionPoint(119);
            new C115();
FuzzerInjectionPoint(120);
            const t5 = {};
FuzzerInjectionPoint(121);
            t5.h = v97;
FuzzerInjectionPoint(122);
            const t7 = {};
FuzzerInjectionPoint(123);
            t7.h = v97;
FuzzerInjectionPoint(124);
            const v121 = {};
FuzzerInjectionPoint(125);
            v121.h = v97;
FuzzerInjectionPoint(126);
            v121.f = C86;
FuzzerInjectionPoint(127);
            const v122 = {};
FuzzerInjectionPoint(128);
            v122.EPSILON = v97;
FuzzerInjectionPoint(129);
            v122.c = this;
FuzzerInjectionPoint(130);
            v122.b = this;
FuzzerInjectionPoint(131);
            !this;
FuzzerInjectionPoint(132);
            6 >>> 3;
FuzzerInjectionPoint(133);
            return 3 << 3;
FuzzerInjectionPoint(134);
        },

    };
FuzzerInjectionPoint(136);
    return v128;
FuzzerInjectionPoint(137);
}
FuzzerInjectionPoint(138);
let v129 = f109(1347059901, 1347059901, v107, v104);
FuzzerInjectionPoint(139);
f109(3127, 1347059901, f109);
FuzzerInjectionPoint(140);
const v131 = f108();
FuzzerInjectionPoint(141);
%PrepareFunctionForOptimization(f108);
FuzzerInjectionPoint(142);
f108();
FuzzerInjectionPoint(143);
const v133 = f108();
FuzzerInjectionPoint(144);
%OptimizeMaglevOnNextCall(f108);
FuzzerInjectionPoint(145);
let v134 = f108();
FuzzerInjectionPoint(146);
[v129,v134,...BigInt64Array] = v131;
FuzzerInjectionPoint(147);
new Uint32Array(v133, 2455, v134);
FuzzerInjectionPoint(148);
new Date();