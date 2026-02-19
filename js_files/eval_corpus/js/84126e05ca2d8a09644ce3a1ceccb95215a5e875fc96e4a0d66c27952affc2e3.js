
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2() {
FuzzerInjectionPoint(2);
    let v4 = 128 | 128;
FuzzerInjectionPoint(3);
    v4--;
FuzzerInjectionPoint(4);
    const v7 = this?.URIError;
FuzzerInjectionPoint(5);
    try { new v7(this); } catch (e) {}
FuzzerInjectionPoint(6);
    const v9 = this.console;
FuzzerInjectionPoint(7);
    try { v9.dir(); } catch (e) {}
FuzzerInjectionPoint(8);
    v9.profile();
FuzzerInjectionPoint(9);
    v9.profileEnd();
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
f2();
FuzzerInjectionPoint(12);
-4294967297n ^ -4294967297n;
FuzzerInjectionPoint(13);
function F16(a18) {
FuzzerInjectionPoint(14);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(15);
    this.a = a18;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
const v19 = new F16(268435456n);
FuzzerInjectionPoint(18);
v19.a;
FuzzerInjectionPoint(19);
const v21 = new F16(v19);
FuzzerInjectionPoint(20);
v21.h = v21;
FuzzerInjectionPoint(21);
new F16(F16);
FuzzerInjectionPoint(22);
try { ("d").trimLeft(); } catch (e) {}
FuzzerInjectionPoint(23);
const t22 = "m";
FuzzerInjectionPoint(24);
t22[0] = "m";
FuzzerInjectionPoint(25);
let v27 = 3;
FuzzerInjectionPoint(26);
const v28 = /o(?<!)/dvsi;
FuzzerInjectionPoint(27);
const v29 = /\x60/dvg;
FuzzerInjectionPoint(28);
function f31(a32, a33) {
FuzzerInjectionPoint(29);
    const v38 = {

        3: v28,

        [Uint32Array](a35, a36) {
FuzzerInjectionPoint(32);
            v29.test(a33);
FuzzerInjectionPoint(33);
        },

    };
FuzzerInjectionPoint(35);
    return v38;
FuzzerInjectionPoint(36);
}
FuzzerInjectionPoint(37);
try { f31(-4294967297n, f2); } catch (e) {}
FuzzerInjectionPoint(38);
const v40 = f31(v29, v29);
FuzzerInjectionPoint(39);
const v41 = v40?.__lookupGetter__;
FuzzerInjectionPoint(40);
try { new v41(268435456n); } catch (e) {}
FuzzerInjectionPoint(41);
const v43 = f31();
FuzzerInjectionPoint(42);
v43[3] = v43;
FuzzerInjectionPoint(43);
const v44 = f31(v40, Uint32Array);
FuzzerInjectionPoint(44);
v44[3];
FuzzerInjectionPoint(45);
Math.tanh(0.4885571886755774);
FuzzerInjectionPoint(46);
function F50() {
FuzzerInjectionPoint(47);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(48);
}
FuzzerInjectionPoint(49);
try { new F50(); } catch (e) {}
FuzzerInjectionPoint(50);
class C53 extends F50 {

}
FuzzerInjectionPoint(52);
C53.prototype = C53;
FuzzerInjectionPoint(53);
class C57 extends C53 {

    constructor(a59, a60, a61, a62) {
FuzzerInjectionPoint(55);
        super();
FuzzerInjectionPoint(56);
        const v65 = new SharedArrayBuffer(268435441, { maxByteLength: 536870887 });
FuzzerInjectionPoint(57);
        const v67 = new Uint16Array(v65);
FuzzerInjectionPoint(58);
        v67.copyWithin(-58130);
FuzzerInjectionPoint(59);
    }

}
FuzzerInjectionPoint(61);
try { C57.apply(0.4885571886755774, v21); } catch (e) {}
FuzzerInjectionPoint(62);
new Uint16Array(v27);
FuzzerInjectionPoint(63);
let v71 = 2;
FuzzerInjectionPoint(64);
v71--;
FuzzerInjectionPoint(65);
try { BigInt64Array(Uint16Array, C57, 268435456n); } catch (e) {}
FuzzerInjectionPoint(66);
new BigInt64Array(v71);
FuzzerInjectionPoint(67);
class C76 {

    static n(a78, a79) {
FuzzerInjectionPoint(69);
        a79.prototype = a79;
FuzzerInjectionPoint(70);
    }

}
FuzzerInjectionPoint(72);
const v80 = C76?.constructor;
FuzzerInjectionPoint(73);
try { new v80(0.4885571886755774); } catch (e) {}
FuzzerInjectionPoint(74);
const v85 = this?.URIError;
FuzzerInjectionPoint(75);
try { new v85(v44); } catch (e) {}
FuzzerInjectionPoint(76);
const t75 = this.Number;
FuzzerInjectionPoint(77);
const v89 = t75().toPrecision(7);
FuzzerInjectionPoint(78);
try { v89.localeCompare(268435441); } catch (e) {}
FuzzerInjectionPoint(79);
new BigInt64Array(4079);
FuzzerInjectionPoint(80);
const v93 = [10,-991804326];
FuzzerInjectionPoint(81);
v93[1] = v93;
FuzzerInjectionPoint(82);
v27++;
FuzzerInjectionPoint(83);
const v96 = new Uint8Array();
FuzzerInjectionPoint(84);
function F97() {
FuzzerInjectionPoint(85);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(86);
}
FuzzerInjectionPoint(87);
function* f100(a101, a102, a103) {
FuzzerInjectionPoint(88);
    const v104 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

        0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

        0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

        0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

        0x01, 0x00,

    ])));
FuzzerInjectionPoint(94);
    delete v96.e;
FuzzerInjectionPoint(95);
    for (let i108 = 0, i109 = 10;

        i108;

        (() => {
FuzzerInjectionPoint(98);
            try { F97.setUTCHours(a102, i108, F97, false, a103); } catch (e) {}
FuzzerInjectionPoint(99);
        })()) {
FuzzerInjectionPoint(100);
    }
FuzzerInjectionPoint(101);
    return a102;
FuzzerInjectionPoint(102);
}
FuzzerInjectionPoint(103);
const v116 = ({}).constructor;
FuzzerInjectionPoint(104);
try { v116.keys(v96); } catch (e) {}
FuzzerInjectionPoint(105);
const v118 = v116.entries(v93);
FuzzerInjectionPoint(106);
try { v118.some(v118); } catch (e) {}