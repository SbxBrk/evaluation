
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
new Uint16Array(4);
FuzzerInjectionPoint(2);
new Int16Array(257);
FuzzerInjectionPoint(3);
function F8(a10, a11, a12, a13) {
FuzzerInjectionPoint(4);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(5);
    a11.concat();
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
for (const v16 in []) {
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
new Uint16Array(660);
FuzzerInjectionPoint(10);
new BigInt64Array(129);
FuzzerInjectionPoint(11);
new Uint8ClampedArray(7);
FuzzerInjectionPoint(12);
new Int16Array(9);
FuzzerInjectionPoint(13);
function F27() {
FuzzerInjectionPoint(14);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(15);
    this.h = 8;
FuzzerInjectionPoint(16);
    this.e = 8;
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
const v30 = new F27();
FuzzerInjectionPoint(19);
const v31 = new F27();
FuzzerInjectionPoint(20);
new F27();
FuzzerInjectionPoint(21);
function F33(a35) {
FuzzerInjectionPoint(22);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(23);
    this.g = this;
FuzzerInjectionPoint(24);
    a35[65536] = Uint16Array;
FuzzerInjectionPoint(25);
    this.g = a35;
FuzzerInjectionPoint(26);
    this.b = v30;
FuzzerInjectionPoint(27);
    this.f = a35;
FuzzerInjectionPoint(28);
}
FuzzerInjectionPoint(29);
function F37(a39) {
FuzzerInjectionPoint(30);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(31);
    this.h = a39;
FuzzerInjectionPoint(32);
}
FuzzerInjectionPoint(33);
new F37(-1000000000.0);
FuzzerInjectionPoint(34);
const v41 = new F33(v31);
FuzzerInjectionPoint(35);
const v42 = new F33(F33);
FuzzerInjectionPoint(36);
new F33(v30);
FuzzerInjectionPoint(37);
new Int32Array(573);
FuzzerInjectionPoint(38);
try { v41(Int32Array, 573, Int32Array); } catch (e) {}
FuzzerInjectionPoint(39);
new Float64Array(10);
FuzzerInjectionPoint(40);
new BigUint64Array(64);
FuzzerInjectionPoint(41);
new Uint8ClampedArray(0);
FuzzerInjectionPoint(42);
function f58() {
FuzzerInjectionPoint(43);
    return f58;
FuzzerInjectionPoint(44);
}
FuzzerInjectionPoint(45);
gc();
FuzzerInjectionPoint(46);
new Float64Array(3904);
FuzzerInjectionPoint(47);
new Uint32Array(1858);
FuzzerInjectionPoint(48);
const v67 = new BigUint64Array();
FuzzerInjectionPoint(49);
class C69 {

    constructor(a71, a72) {
FuzzerInjectionPoint(51);
    }

}
FuzzerInjectionPoint(53);
v67.__proto__ = C69;
FuzzerInjectionPoint(54);
try { new Symbol(); } catch (e) {}
FuzzerInjectionPoint(55);
const v80 = new Uint8Array(660);
FuzzerInjectionPoint(56);
var b = 160;
FuzzerInjectionPoint(57);
try {
FuzzerInjectionPoint(58);
    --b;
FuzzerInjectionPoint(59);
    v80[b] = -1900691789;
FuzzerInjectionPoint(60);
    Date.prototype &= 14;
FuzzerInjectionPoint(61);
} catch(e83) {
FuzzerInjectionPoint(62);
}
FuzzerInjectionPoint(63);
const v84 = new C69(C69, C69);
FuzzerInjectionPoint(64);
v42.f;
FuzzerInjectionPoint(65);
[127,4096,8,268435456,952105999,-54257,-7,-128,-2];
FuzzerInjectionPoint(66);
const v88 = [-891396520];
FuzzerInjectionPoint(67);
const v89 = [60194,2147483647,1073741824];
FuzzerInjectionPoint(68);
try { v84.n(Float64Array); } catch (e) {}
FuzzerInjectionPoint(69);
function f91(a92) {
FuzzerInjectionPoint(70);
    const v95 = {

        f: a92,

        4: a92,

        __proto__: v31,

        ...v88,

        h: 573,

        a: BigUint64Array,

        [-4294967295](a94) {
FuzzerInjectionPoint(78);
        },

    };
FuzzerInjectionPoint(80);
    v95[65536] = v89;
FuzzerInjectionPoint(81);
    v95[65536] = v95;
FuzzerInjectionPoint(82);
    return v95;
FuzzerInjectionPoint(83);
}
FuzzerInjectionPoint(84);
f91(C69);
FuzzerInjectionPoint(85);
f91();
FuzzerInjectionPoint(86);
%OptimizeFunctionOnNextCall(f91);
FuzzerInjectionPoint(87);
f91();
FuzzerInjectionPoint(88);
[2.2382557858024164e+307,-3.1486796532599345e+307,1000000.0,-305.3430429173918,1000000000000.0,-441121.9968713613,-8.800639632516411,-2.220446049250313e-16];
FuzzerInjectionPoint(89);
[4294967296,64,-268435456,129,512,2083638636,9007199254740992,4,1034550994,0];