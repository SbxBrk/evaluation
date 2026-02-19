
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
const v4 = new F0();
FuzzerInjectionPoint(8);
let {"c":v6,"d":v7,"f":v8,} = F0;
FuzzerInjectionPoint(9);
F0 < F0;
FuzzerInjectionPoint(10);
let v10 = new WebAssembly.Memory({ initial: 5, maximum: 17706, address: 'i32' });
FuzzerInjectionPoint(11);
let v11 = new WebAssembly.Tag({parameters: ["f64", "f32", "f32", "i32", "i32", "i32", "f32", "i32", "i64"]});
FuzzerInjectionPoint(12);
const v12 = WeakSet?.apply;
FuzzerInjectionPoint(13);
try { new v12(v3, F0); } catch (e) {}
FuzzerInjectionPoint(14);
const v14 = new WeakSet();
FuzzerInjectionPoint(15);
-5;
FuzzerInjectionPoint(16);
function f20(a21, a22, a23) {
FuzzerInjectionPoint(17);
    a21.c = a21;
FuzzerInjectionPoint(18);
    a22.b = a22;
FuzzerInjectionPoint(19);
    const v24 = a23?.constructor;
FuzzerInjectionPoint(20);
    try { new v24(); } catch (e) {}
FuzzerInjectionPoint(21);
    const v28 = {

        get h() {
FuzzerInjectionPoint(23);
            v4.c /= 1.6250695927787994e+308;
FuzzerInjectionPoint(24);
            v4[1];
FuzzerInjectionPoint(25);
            return this;
FuzzerInjectionPoint(26);
        },

        b: v3,

        [F0]: a21,

        h: a23,

        e: WeakSet,

        c: a21,

        __proto__: v14,

        f: 1024,

        d: v3,

    };
FuzzerInjectionPoint(36);
    return v28;
FuzzerInjectionPoint(37);
}
FuzzerInjectionPoint(38);
const v30 = f20(f20, v3, f20(F0, v4, v14));
FuzzerInjectionPoint(39);
const v31 = f20(5, v30, v30);
FuzzerInjectionPoint(40);
v31.d = v31;
FuzzerInjectionPoint(41);
[];
FuzzerInjectionPoint(42);
let v34 = -1000000000.0;
FuzzerInjectionPoint(43);
v34--;
FuzzerInjectionPoint(44);
const v38 = new Set();
FuzzerInjectionPoint(45);
try { v38.keys(); } catch (e) {}
FuzzerInjectionPoint(46);
let v40 = [0.8906286275430941,v34,v38,v34,0.8906286275430941];
FuzzerInjectionPoint(47);
const v41 = [-1000000000000.0,v38,-1000000000000.0,Set,Set];
FuzzerInjectionPoint(48);
[Set,0.8906286275430941,-1000000000000.0,0.8906286275430941,v40];
FuzzerInjectionPoint(49);
class C43 {

    [Set] = -1000000000000.0;

    p(a45, a46) {
FuzzerInjectionPoint(52);
        const t51 = {};
FuzzerInjectionPoint(53);
        t51.h = this;
FuzzerInjectionPoint(54);
        const t53 = {};
FuzzerInjectionPoint(55);
        t53.c = this;
FuzzerInjectionPoint(56);
        const v49 = {};
FuzzerInjectionPoint(57);
        v49.h = this;
FuzzerInjectionPoint(58);
        v49.c = this;
FuzzerInjectionPoint(59);
        v49.a = a46;
FuzzerInjectionPoint(60);
        const v50 = {};
FuzzerInjectionPoint(61);
        v50.h = this;
FuzzerInjectionPoint(62);
        v50.c = this;
FuzzerInjectionPoint(63);
        v50.d = this;
FuzzerInjectionPoint(64);
        return v38;
FuzzerInjectionPoint(65);
    }

}
FuzzerInjectionPoint(67);
const v51 = new C43();
FuzzerInjectionPoint(68);
try { C43.p(C43, Set); } catch (e) {}
FuzzerInjectionPoint(69);
new C43();
FuzzerInjectionPoint(70);
v40 = v41;
FuzzerInjectionPoint(71);
const v58 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

    0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x04,

    0x01, 0x60, 0x00, 0x00, 0x03, 0x01, 0x00, 0x04, 0x04, 0x01,

    0x70, 0x00, 0x0A, 0x05, 0x01, 0x00, 0x0D, 0x03, 0x01, 0x00,

    0x00, 0x06, 0x01, 0x00, 0x07, 0x07, 0x01, 0x03, 0x77, 0x74,

    0x30, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A, 0x01, 0x00,

])));
FuzzerInjectionPoint(78);
v58.exports;
FuzzerInjectionPoint(79);
try { C43(); } catch (e) {}
FuzzerInjectionPoint(80);
const v61 = {};
FuzzerInjectionPoint(81);
const v62 = {};
FuzzerInjectionPoint(82);
v62.e = Set;
FuzzerInjectionPoint(83);
v62.a = v51;
FuzzerInjectionPoint(84);
const v63 = {};
FuzzerInjectionPoint(85);
v63.h = v63;
FuzzerInjectionPoint(86);
v63.e = Set;
FuzzerInjectionPoint(87);
v63.a = v51;
FuzzerInjectionPoint(88);
v63.b = v41;
FuzzerInjectionPoint(89);
const v64 = {};
FuzzerInjectionPoint(90);
gc();
FuzzerInjectionPoint(91);
f20(this, v51, f20);
FuzzerInjectionPoint(92);
%PrepareFunctionForOptimization(f20);
FuzzerInjectionPoint(93);
f20(this, v51, f20);
FuzzerInjectionPoint(94);
f20(this, v51, f20);
FuzzerInjectionPoint(95);
%OptimizeMaglevOnNextCall(f20);
FuzzerInjectionPoint(96);
f20(this, v51, f20);
FuzzerInjectionPoint(97);
v64.e = Set;
FuzzerInjectionPoint(98);
v64.a = v51;
FuzzerInjectionPoint(99);
v64.b = -1000000000000.0;