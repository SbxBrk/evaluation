
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
[-536870912];
FuzzerInjectionPoint(2);
[-299419230,536870889,1428522247,2147483648,-5393,536870888,-536870912,57221,536870912];
FuzzerInjectionPoint(3);
[-65537,3,536870888,-9856,4,1735790511,-3,3];
FuzzerInjectionPoint(4);
[Infinity,Infinity];
FuzzerInjectionPoint(5);
[2,-1537836501,1000,15,-216891331,14,6,-65536,8];
FuzzerInjectionPoint(6);
[9007199254740990,-1558912774,-39889];
FuzzerInjectionPoint(7);
function F11() {
FuzzerInjectionPoint(8);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(9);
    this.e = 8;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
const v14 = new F11();
FuzzerInjectionPoint(12);
function F15(a17) {
FuzzerInjectionPoint(13);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(14);
    this.g = this;
FuzzerInjectionPoint(15);
    a17[65536] = Uint16Array;
FuzzerInjectionPoint(16);
    this.b = v14;
FuzzerInjectionPoint(17);
    this.f = a17;
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
new F15(F15);
FuzzerInjectionPoint(20);
class C19 {

}
FuzzerInjectionPoint(22);
function f22(a23, a24, a25) {
FuzzerInjectionPoint(23);
    const v26 = { __proto__: a24, f: 9007199254740991, [536870888]: 1.5554632819502635e+308 };
FuzzerInjectionPoint(24);
}
FuzzerInjectionPoint(25);
function f27() {
FuzzerInjectionPoint(26);
}
FuzzerInjectionPoint(27);
class C28 extends f27 {

}
FuzzerInjectionPoint(29);
const v29 = new C28();
FuzzerInjectionPoint(30);
v29.constructor;
FuzzerInjectionPoint(31);
f22();
FuzzerInjectionPoint(32);
const v33 = [255,8,-4,1,1318086974];
FuzzerInjectionPoint(33);
const v38 = new Int32Array(1);
FuzzerInjectionPoint(34);
v38[0];
FuzzerInjectionPoint(35);
const v40 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

    0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

    0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

    0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

    0x01, 0x00,

])));
FuzzerInjectionPoint(41);
let v41;
FuzzerInjectionPoint(42);
try { v41 = new BigInt64Array(v33); } catch (e) {}
FuzzerInjectionPoint(43);
const v42 = [];
FuzzerInjectionPoint(44);
const v44 = { 1: "function" };
FuzzerInjectionPoint(45);
for (let v45 = 0; v45 < 100; v45++) {
FuzzerInjectionPoint(46);
    function f46() {
FuzzerInjectionPoint(47);
        const v47 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(48);
        for (let v48 = 0; v48 < 5; v48++) {
FuzzerInjectionPoint(49);
            v47 ^ v47;
FuzzerInjectionPoint(50);
        }
FuzzerInjectionPoint(51);
        return v47;
FuzzerInjectionPoint(52);
    }
FuzzerInjectionPoint(53);
    f46();
FuzzerInjectionPoint(54);
    let v51 = undefined;
FuzzerInjectionPoint(55);
    const v54 = {

        a: v41,

        [v42]: 3.0,

        4147777986: C28,

        ...C19,

        __proto__: v42,

        valueOf() {
FuzzerInjectionPoint(62);
            const v53 = {};
FuzzerInjectionPoint(63);
        },

    };
FuzzerInjectionPoint(65);
    v51 = v54;
FuzzerInjectionPoint(66);
    function f55() {
FuzzerInjectionPoint(67);
        const v56 = [11,-46062,11,8402];
FuzzerInjectionPoint(68);
        for (let v57 = 0; v57 < 5; v57++) {
FuzzerInjectionPoint(69);
            v56[v57];
FuzzerInjectionPoint(70);
        }
FuzzerInjectionPoint(71);
    }
FuzzerInjectionPoint(72);
    f55();
FuzzerInjectionPoint(73);
}