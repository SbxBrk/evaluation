
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    this.d = 536870889;
FuzzerInjectionPoint(4);
    this.c = 536870889;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
const v3 = new F0();
FuzzerInjectionPoint(7);
F0[2] = F0;
FuzzerInjectionPoint(8);
v3.c;
FuzzerInjectionPoint(9);
v3.d;
FuzzerInjectionPoint(10);
const v7 = v3.f;
FuzzerInjectionPoint(11);
v3 < F0;
FuzzerInjectionPoint(12);
let v9 = new WebAssembly.Memory({ initial: 5, maximum: 17706, address: 'i32' });
FuzzerInjectionPoint(13);
let v10 = new WebAssembly.Tag({parameters: ["f64", "f32", "f32", "i32", "i32", "i32", "f32", "i32", "i64"]});
FuzzerInjectionPoint(14);
try { WeakSet(F0, F0); } catch (e) {}
FuzzerInjectionPoint(15);
const v12 = new WeakSet();
FuzzerInjectionPoint(16);
3.0 - 3.0;
FuzzerInjectionPoint(17);
for (const v18 in v7) {
FuzzerInjectionPoint(18);
    v12.a = F0;
FuzzerInjectionPoint(19);
    let v20 = -7;
FuzzerInjectionPoint(20);
    Math.log(WeakSet);
FuzzerInjectionPoint(21);
    WeakSet ^ v20;
FuzzerInjectionPoint(22);
    WeakSet << v20--;
FuzzerInjectionPoint(23);
}
FuzzerInjectionPoint(24);
function f25(a26, a27, a28) {
FuzzerInjectionPoint(25);
    a27.b = a27;
FuzzerInjectionPoint(26);
    const v29 = a28?.constructor;
FuzzerInjectionPoint(27);
    try { new v29(); } catch (e) {}
FuzzerInjectionPoint(28);
    const v32 = {

        get h() {
FuzzerInjectionPoint(30);
            F0.c /= 1.6250695927787994e+308;
FuzzerInjectionPoint(31);
        },

        b: F0,

        [v3]: a26,

        h: a28,

        c: a26,

        __proto__: v12,

    };
FuzzerInjectionPoint(38);
    return v32;
FuzzerInjectionPoint(39);
}
FuzzerInjectionPoint(40);
const v34 = f25(f25, F0, f25(v3, F0));
FuzzerInjectionPoint(41);
f25(5, v34, v34);
FuzzerInjectionPoint(42);
[];
FuzzerInjectionPoint(43);
let v38 = -1000000000.0;
FuzzerInjectionPoint(44);
v38--;
FuzzerInjectionPoint(45);
const v42 = new Set();
FuzzerInjectionPoint(46);
try { v42.keys(); } catch (e) {}
FuzzerInjectionPoint(47);
let v44 = [0.8906286275430941,v38,v42,v38,0.8906286275430941];
FuzzerInjectionPoint(48);
const v45 = [-1000000000000.0,v42,-1000000000000.0,Set,Set];
FuzzerInjectionPoint(49);
[Set,0.8906286275430941,-1000000000000.0,0.8906286275430941,v44];
FuzzerInjectionPoint(50);
class C47 {

    [Set] = -1000000000000.0;

    p(a49, a50) {
FuzzerInjectionPoint(53);
        const t52 = {};
FuzzerInjectionPoint(54);
        t52.h = this;
FuzzerInjectionPoint(55);
        const t54 = {};
FuzzerInjectionPoint(56);
        t54.h = this;
FuzzerInjectionPoint(57);
        const t56 = {};
FuzzerInjectionPoint(58);
        t56.a = a50;
FuzzerInjectionPoint(59);
        const v54 = {};
FuzzerInjectionPoint(60);
        v54.c = this;
FuzzerInjectionPoint(61);
        v54.d = this;
FuzzerInjectionPoint(62);
        return v42;
FuzzerInjectionPoint(63);
    }

}
FuzzerInjectionPoint(65);
const v55 = new C47();
FuzzerInjectionPoint(66);
const v56 = new C47();
FuzzerInjectionPoint(67);
v56.p(v56, Set);
FuzzerInjectionPoint(68);
v44 = v45;
FuzzerInjectionPoint(69);
const v60 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

    0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

    0x00, 0x03, 0x01, 0x00, 0x04, 0x04, 0x01, 0x70, 0x00, 0x0A,

    0x05, 0x01, 0x00, 0x06, 0x01, 0x00, 0x07, 0x07, 0x01, 0x03,

    0x77, 0x74, 0x30, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A, 0x01,

    0x00,

])));
FuzzerInjectionPoint(76);
v60.exports;
FuzzerInjectionPoint(77);
Object.defineProperty(v55, 10, { value: v42 });
FuzzerInjectionPoint(78);
const t82 = {};
FuzzerInjectionPoint(79);
t82.e = Set;
FuzzerInjectionPoint(80);
const v63 = {};
FuzzerInjectionPoint(81);
v63.e = Set;
FuzzerInjectionPoint(82);
v63.a = v55;
FuzzerInjectionPoint(83);
const v64 = {};
FuzzerInjectionPoint(84);
v64.h = v64;
FuzzerInjectionPoint(85);
v64.e = Set;
FuzzerInjectionPoint(86);
v64.a = v55;
FuzzerInjectionPoint(87);
v64.b = v45;
FuzzerInjectionPoint(88);
const v65 = {};
FuzzerInjectionPoint(89);
gc();
FuzzerInjectionPoint(90);
f25(this, v55, f25);
FuzzerInjectionPoint(91);
%PrepareFunctionForOptimization(f25);
FuzzerInjectionPoint(92);
f25(this, v55, f25);
FuzzerInjectionPoint(93);
f25(this, v55, f25);
FuzzerInjectionPoint(94);
%OptimizeMaglevOnNextCall(f25);
FuzzerInjectionPoint(95);
f25(this, v55, f25);
FuzzerInjectionPoint(96);
v65.e = Set;
FuzzerInjectionPoint(97);
gc({ execution: "async", type: "major" });
FuzzerInjectionPoint(98);
v65.b = -1000000000000.0;