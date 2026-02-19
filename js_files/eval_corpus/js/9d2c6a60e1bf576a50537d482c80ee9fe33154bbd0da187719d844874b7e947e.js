
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    this.h = -11;
FuzzerInjectionPoint(4);
    this.b = -11;
FuzzerInjectionPoint(5);
    this.a = -11;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
new F0();
FuzzerInjectionPoint(8);
const v4 = new F0();
FuzzerInjectionPoint(9);
new F0();
FuzzerInjectionPoint(10);
[-1000.0,-2.220446049250313e-16,-1e-15,-1.195143797978309,684.823923653332,-848.4378740067244];
FuzzerInjectionPoint(11);
[2.0,3.0,702.914429004655,5.0,2.0,-5.0,-1000000000000.0];
FuzzerInjectionPoint(12);
[1.3467052867846938,269484.15381522826,2.0];
FuzzerInjectionPoint(13);
new BigInt64Array(1480);
FuzzerInjectionPoint(14);
new Uint16Array(2911);
FuzzerInjectionPoint(15);
function f15(a16) {
FuzzerInjectionPoint(16);
    return v4;
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
class C17 extends f15 {

    e;

    static d;

}
FuzzerInjectionPoint(22);
new Int8Array(3874);
FuzzerInjectionPoint(23);
function f21() {
FuzzerInjectionPoint(24);
}
FuzzerInjectionPoint(25);
class C25 {

    get h() {
FuzzerInjectionPoint(27);
        this.__proto__ = this;
FuzzerInjectionPoint(28);
        !this;
FuzzerInjectionPoint(29);
        return this;
FuzzerInjectionPoint(30);
    }

    [2.341494867045885];

    static 3;

    static h;

    5;

    a;

}
FuzzerInjectionPoint(37);
try { new C25(); } catch (e) {}
FuzzerInjectionPoint(38);
let v29;
FuzzerInjectionPoint(39);
try { v29 = new C25(); } catch (e) {}
FuzzerInjectionPoint(40);
const v30 = new C25();
FuzzerInjectionPoint(41);
const v31 = v30[5];
FuzzerInjectionPoint(42);
let v32 = 0;
FuzzerInjectionPoint(43);
while (v32 < 8) {
FuzzerInjectionPoint(44);
    gc({ execution: "async", type: "minor" });
FuzzerInjectionPoint(45);
    v32++;
FuzzerInjectionPoint(46);
}
FuzzerInjectionPoint(47);
const v41 = new C25();
FuzzerInjectionPoint(48);
new C25();
FuzzerInjectionPoint(49);
const v44 = -512;
FuzzerInjectionPoint(50);
const v46 = new BigUint64Array(512);
FuzzerInjectionPoint(51);
let v47;
FuzzerInjectionPoint(52);
try { v47 = v46.entries(); } catch (e) {}
FuzzerInjectionPoint(53);
try { v47.reduce(v41); } catch (e) {}
FuzzerInjectionPoint(54);
new Int8Array(0);
FuzzerInjectionPoint(55);
const v54 = new Int8Array(129);
FuzzerInjectionPoint(56);
const v55 = v54?.constructor;
FuzzerInjectionPoint(57);
try { new v55(v54, 0, 0); } catch (e) {}
FuzzerInjectionPoint(58);
class C57 {

}
FuzzerInjectionPoint(60);
gc.b = gc;
FuzzerInjectionPoint(61);
const v59 = gc();
FuzzerInjectionPoint(62);
v59 ?? v59;
FuzzerInjectionPoint(63);
function f62() {
FuzzerInjectionPoint(64);
    function f63(a64) {
FuzzerInjectionPoint(65);
        a64 ?? a64;
FuzzerInjectionPoint(66);
        a64 ?? a64;
FuzzerInjectionPoint(67);
        const v69 = {

            set b(a68) {
FuzzerInjectionPoint(69);
                Uint8ClampedArray.c = a64;
FuzzerInjectionPoint(70);
            },

        };
FuzzerInjectionPoint(72);
        [2147483647,-49947,1453583453,-43503,2,-3,-7,2087362993];
FuzzerInjectionPoint(73);
        [-33121,14,11,255566851,1073741824,-9007199254740992,-4294967297,45503,2,-65537];
FuzzerInjectionPoint(74);
        [5,12,1073741823,-65537,-1044761687,-49638,-65537,9223372036854775807];
FuzzerInjectionPoint(75);
        new Uint8ClampedArray(16);
FuzzerInjectionPoint(76);
        new Uint8Array(310);
FuzzerInjectionPoint(77);
        new Uint8ClampedArray(650);
FuzzerInjectionPoint(78);
        const v82 = v69?.__defineGetter__;
FuzzerInjectionPoint(79);
        try { new v82(512, 512); } catch (e) {}
FuzzerInjectionPoint(80);
        return v69;
FuzzerInjectionPoint(81);
    }
FuzzerInjectionPoint(82);
    try { f63(Int8Array); } catch (e) {}
FuzzerInjectionPoint(83);
    let v85;
FuzzerInjectionPoint(84);
    try { v85 = new f63(f63); } catch (e) {}
FuzzerInjectionPoint(85);
    const v86 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

        0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

        0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

        0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

        0x01, 0x00,

    ])));
FuzzerInjectionPoint(91);
    const v87 = v86?.constructor;
FuzzerInjectionPoint(92);
    let v88;
FuzzerInjectionPoint(93);
    try { v88 = new v87(2.341494867045885); } catch (e) {}
FuzzerInjectionPoint(94);
    if (v85 != v85) {
FuzzerInjectionPoint(95);
        Int8Array % 359.477608864657;
FuzzerInjectionPoint(96);
    } else {
FuzzerInjectionPoint(97);
        new C57(v44, v31, v88, v87, v44, v32);
FuzzerInjectionPoint(98);
    }
FuzzerInjectionPoint(99);
    v88 ?? v88;
FuzzerInjectionPoint(100);
    const v93 = v86.exports;
FuzzerInjectionPoint(101);
    v93.e = v93;
FuzzerInjectionPoint(102);
    f63();
FuzzerInjectionPoint(103);
    return Uint8ClampedArray;
FuzzerInjectionPoint(104);
}
FuzzerInjectionPoint(105);
const v95 = f62();
FuzzerInjectionPoint(106);
try { v95.from(2.341494867045885); } catch (e) {}
FuzzerInjectionPoint(107);
f62();
FuzzerInjectionPoint(108);
const v99 = new Float64Array(v59);
FuzzerInjectionPoint(109);
try { v99.reduceRight(v29); } catch (e) {}
FuzzerInjectionPoint(110);
%OptimizeMaglevOnNextCall(f62);
FuzzerInjectionPoint(111);
const v101 = f62();
FuzzerInjectionPoint(112);
let v102;
FuzzerInjectionPoint(113);
try { v102 = new v101(f62, f62, Uint8ClampedArray); } catch (e) {}
FuzzerInjectionPoint(114);
try { v102.reduceRight(359.477608864657); } catch (e) {}