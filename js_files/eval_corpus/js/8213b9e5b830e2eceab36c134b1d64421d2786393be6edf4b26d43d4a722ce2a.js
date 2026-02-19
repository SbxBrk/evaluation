
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
new Uint32Array(1024);
FuzzerInjectionPoint(2);
new BigUint64Array(3466);
FuzzerInjectionPoint(3);
new Uint8Array(16);
FuzzerInjectionPoint(4);
new Float32Array(732);
FuzzerInjectionPoint(5);
new Uint8ClampedArray(3367);
FuzzerInjectionPoint(6);
function F17() {
FuzzerInjectionPoint(7);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
class C24 extends F17 {

    constructor(a26, a27, a28) {
FuzzerInjectionPoint(11);
        try { new a26(F17, a28, a28, -65536n, a28); } catch (e) {}
FuzzerInjectionPoint(12);
    }

}
FuzzerInjectionPoint(14);
function F30(a32, a33, a34, a35) {
FuzzerInjectionPoint(15);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(16);
    this.f = -65536n;
FuzzerInjectionPoint(17);
    this.d = a34;
FuzzerInjectionPoint(18);
    const v36 = [-21603.41681207728,0.0,1.0,-4.0,-3.1704553645229616,-2.220446049250313e-16,8.539133097682312e+307,-460.6081428209417];
FuzzerInjectionPoint(19);
    function f37(a38, a39) {
FuzzerInjectionPoint(20);
        const v40 = { [v36]: a39 };
FuzzerInjectionPoint(21);
        class C41 {

        }
FuzzerInjectionPoint(23);
        new C41();
FuzzerInjectionPoint(24);
    }
FuzzerInjectionPoint(25);
    this.f = a35;
FuzzerInjectionPoint(26);
    this.b = a32;
FuzzerInjectionPoint(27);
}
FuzzerInjectionPoint(28);
new F30(-29708n, C24, 1024n);
FuzzerInjectionPoint(29);
const v44 = new F30(-29708n, F17, -29708n, F17);
FuzzerInjectionPoint(30);
/(?:ab)?/mdvgy;
FuzzerInjectionPoint(31);
const v46 = /(bW)/uds;
FuzzerInjectionPoint(32);
const v47 = /05[\xf0\x9f\x92\xa9-\xf4\x8f\xbf\xbf](?<!a)a\s+/ug;
FuzzerInjectionPoint(33);
function f48() {
FuzzerInjectionPoint(34);
    let v49;
FuzzerInjectionPoint(35);
    try { v49 = F17.m(-29708n, F17, F17, F17, C24); } catch (e) {}
FuzzerInjectionPoint(36);
    Symbol = v44;
FuzzerInjectionPoint(37);
    return v49;
FuzzerInjectionPoint(38);
}
FuzzerInjectionPoint(39);
v47[Symbol.toPrimitive] = f48;
FuzzerInjectionPoint(40);
function F53(a55) {
FuzzerInjectionPoint(41);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(42);
    function f56(a57) {
FuzzerInjectionPoint(43);
        delete this[v47];
FuzzerInjectionPoint(44);
    }
FuzzerInjectionPoint(45);
    Object.defineProperty(this, "f", { configurable: true, set: f56 });
FuzzerInjectionPoint(46);
}
FuzzerInjectionPoint(47);
const v59 = new F53(v46);
FuzzerInjectionPoint(48);
new F53();
FuzzerInjectionPoint(49);
new Date(Date, Date);
FuzzerInjectionPoint(50);
let v67 = /7[\cA](?<a>(?<b>(?<c>(?<d>.).).).)+/udgi;
FuzzerInjectionPoint(51);
v67 &= v67;
FuzzerInjectionPoint(52);
const v68 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

    0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

    0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

    0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

    0x01, 0x00,

])));
FuzzerInjectionPoint(58);
v68.constructor;
FuzzerInjectionPoint(59);
class C71 {

    static p(a73, a74) {
FuzzerInjectionPoint(61);
        a74 = a73;
FuzzerInjectionPoint(62);
        return this;
FuzzerInjectionPoint(63);
    }

    static n(a76, a77) {
FuzzerInjectionPoint(65);
        class C78 extends F53 {

            #a = v59;

            [v46] = a76;

            static #g = this;

        }
FuzzerInjectionPoint(70);
        new C78();
FuzzerInjectionPoint(71);
        new C78();
FuzzerInjectionPoint(72);
    }

}
FuzzerInjectionPoint(74);
new C71();
FuzzerInjectionPoint(75);
new C71();
FuzzerInjectionPoint(76);
new C71(C24, -65536n);
FuzzerInjectionPoint(77);
let v84 = 1347059901;
FuzzerInjectionPoint(78);
new Int8Array(v84);
FuzzerInjectionPoint(79);
const v89 = new Uint32Array();
FuzzerInjectionPoint(80);
new BigInt64Array(2455);
FuzzerInjectionPoint(81);
function f93() {
FuzzerInjectionPoint(82);
    return v89;
FuzzerInjectionPoint(83);
}
FuzzerInjectionPoint(84);
function f94(a95, a96, a97, a98) {
FuzzerInjectionPoint(85);
    return {};
FuzzerInjectionPoint(86);
}
FuzzerInjectionPoint(87);
f94(3127, v84, f94, 2455);
FuzzerInjectionPoint(88);
const v101 = f93();
FuzzerInjectionPoint(89);
%PrepareFunctionForOptimization(f93);
FuzzerInjectionPoint(90);
f93();
FuzzerInjectionPoint(91);
f93();
FuzzerInjectionPoint(92);
%OptimizeMaglevOnNextCall(f93);
FuzzerInjectionPoint(93);
[v84,f93,...BigInt64Array] = v101;