
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new WeakMap();
FuzzerInjectionPoint(2);
function f2(a3) {
FuzzerInjectionPoint(3);
    const v16 = {

        set g(a5) {
FuzzerInjectionPoint(5);
            gc();
FuzzerInjectionPoint(6);
        },

        d: a3,

        p(a9, a10) {
FuzzerInjectionPoint(9);
            gc({ execution: "async", type: "major" });
FuzzerInjectionPoint(10);
            return WeakMap;
FuzzerInjectionPoint(11);
        },

    };
FuzzerInjectionPoint(13);
    return v16;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
const v17 = f2(f2);
FuzzerInjectionPoint(16);
try { v17.p(f2, WeakMap); } catch (e) {}
FuzzerInjectionPoint(17);
const v19 = v17.g;
FuzzerInjectionPoint(18);
const v20 = f2(f2);
FuzzerInjectionPoint(19);
const v21 = f2(v20);
FuzzerInjectionPoint(20);
const v22 = v21?.__defineSetter__;
FuzzerInjectionPoint(21);
try { new v22(v19, v20); } catch (e) {}
FuzzerInjectionPoint(22);
const v24 = [v21,v17,v20,v20,v21];
FuzzerInjectionPoint(23);
v24[2] = v24;
FuzzerInjectionPoint(24);
const v25 = [v20,v24,WeakMap,f2];
FuzzerInjectionPoint(25);
[v1,v17,v25,v24];
FuzzerInjectionPoint(26);
class C27 {

    static set b(a29) {
FuzzerInjectionPoint(28);
        if (a29) {
FuzzerInjectionPoint(29);
            try {
FuzzerInjectionPoint(30);
                v17.p(this, WeakMap);
FuzzerInjectionPoint(31);
            } catch(e31) {
FuzzerInjectionPoint(32);
            }
FuzzerInjectionPoint(33);
        } else {
FuzzerInjectionPoint(34);
            for (let v32 = 0; v32 < 32; v32++) {
FuzzerInjectionPoint(35);
                a29["p" + v32] = v32;
FuzzerInjectionPoint(36);
            }
FuzzerInjectionPoint(37);
        }
FuzzerInjectionPoint(38);
    }

    static b;

}
FuzzerInjectionPoint(41);
const v35 = new C27();
FuzzerInjectionPoint(42);
try { v35.constructor(); } catch (e) {}
FuzzerInjectionPoint(43);
new C27();
FuzzerInjectionPoint(44);
const v38 = new C27();
FuzzerInjectionPoint(45);
const v39 = v38?.constructor;
FuzzerInjectionPoint(46);
try { new v39(); } catch (e) {}
FuzzerInjectionPoint(47);
const v41 = v38?.constructor;
FuzzerInjectionPoint(48);
v41.prototype = v41;
FuzzerInjectionPoint(49);
let v42;
FuzzerInjectionPoint(50);
try { v42 = new v41(); } catch (e) {}
FuzzerInjectionPoint(51);
const v43 = v42?.constructor;
FuzzerInjectionPoint(52);
try { new v43(); } catch (e) {}
FuzzerInjectionPoint(53);
const v46 = new WeakMap();
FuzzerInjectionPoint(54);
const v47 = v46?.__defineSetter__;
FuzzerInjectionPoint(55);
try { new v47(f2, f2); } catch (e) {}
FuzzerInjectionPoint(56);
let v49 = 256;
FuzzerInjectionPoint(57);
v49++;
FuzzerInjectionPoint(58);
let v52;
FuzzerInjectionPoint(59);
try { v52 = new Int8Array(Int8Array, v25, Int8Array); } catch (e) {}
FuzzerInjectionPoint(60);
v52.g = v52;
FuzzerInjectionPoint(61);
const v53 = new Int8Array(v49);
FuzzerInjectionPoint(62);
12 > 12;
FuzzerInjectionPoint(63);
try { Uint16Array.from(C27); } catch (e) {}
FuzzerInjectionPoint(64);
new Uint16Array(12);
FuzzerInjectionPoint(65);
-(~257);
FuzzerInjectionPoint(66);
function F62(a64, a65, a66, a67) {
FuzzerInjectionPoint(67);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(68);
    a64 & a64;
FuzzerInjectionPoint(69);
    a65 >> a65;
FuzzerInjectionPoint(70);
    a66 & a66;
FuzzerInjectionPoint(71);
    a67 + a67;
FuzzerInjectionPoint(72);
    a66 === a66;
FuzzerInjectionPoint(73);
    a67 >> a67;
FuzzerInjectionPoint(74);
    this.h = Uint16Array;
FuzzerInjectionPoint(75);
    this.f = a67;
FuzzerInjectionPoint(76);
    this.e = a64;
FuzzerInjectionPoint(77);
}
FuzzerInjectionPoint(78);
const v74 = new F62(12, 12, 12, 257);
FuzzerInjectionPoint(79);
const v75 = new F62(12, v53, 257, v49);
FuzzerInjectionPoint(80);
const v76 = new F62(12, 12, 257, 12);
FuzzerInjectionPoint(81);
const v77 = v76?.h;
FuzzerInjectionPoint(82);
try { new v77(v53, F62, F62); } catch (e) {}
FuzzerInjectionPoint(83);
function f80() {
FuzzerInjectionPoint(84);
    const v91 = {

        ..."M",

        p(a82, a83) {
FuzzerInjectionPoint(87);
            this.d = this;
FuzzerInjectionPoint(88);
            a82 ?? a82;
FuzzerInjectionPoint(89);
            a83 ?? a83;
FuzzerInjectionPoint(90);
            let v86 = new WebAssembly.Global({ value: "f64", mutable: false }, 4.319357700079234e+307);
FuzzerInjectionPoint(91);
            return v86;
FuzzerInjectionPoint(92);
        },

        [v75](a88, a89, a90) {
FuzzerInjectionPoint(94);
        },

        d: v76,

    };
FuzzerInjectionPoint(97);
    const v93 = v91["p"]();
FuzzerInjectionPoint(98);
    try { v93.type(); } catch (e) {}
FuzzerInjectionPoint(99);
    const v95 = v93.constructor;
FuzzerInjectionPoint(100);
    let v96;
FuzzerInjectionPoint(101);
    try { v96 = new v95("p"); } catch (e) {}
FuzzerInjectionPoint(102);
    v96 ?? v96;
FuzzerInjectionPoint(103);
    const v98 = v95.bind(v93);
FuzzerInjectionPoint(104);
    v98.length = v98;
FuzzerInjectionPoint(105);
    v98.g = v98;
FuzzerInjectionPoint(106);
    const v99 = new F62(257, v74, "p", v49);
FuzzerInjectionPoint(107);
    const v100 = v99?.h;
FuzzerInjectionPoint(108);
    try { new v100("p", "p", v93); } catch (e) {}
FuzzerInjectionPoint(109);
    v99.f = v99;
FuzzerInjectionPoint(110);
    v53[255] &&= v98;
FuzzerInjectionPoint(111);
    return f80;
FuzzerInjectionPoint(112);
}
FuzzerInjectionPoint(113);
const v102 = f80();
FuzzerInjectionPoint(114);
f80();
FuzzerInjectionPoint(115);
const v105 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(116);
function f106(a107, a108) {
FuzzerInjectionPoint(117);
    a107 ?? a107;
FuzzerInjectionPoint(118);
    a108 ?? a108;
FuzzerInjectionPoint(119);
    %OptimizeFunctionOnNextCall(v102);
FuzzerInjectionPoint(120);
    v102();
FuzzerInjectionPoint(121);
}
FuzzerInjectionPoint(122);
let v112;
FuzzerInjectionPoint(123);
try { v112 = new f106(v38, "M"); } catch (e) {}
FuzzerInjectionPoint(124);
try { v112.toString(); } catch (e) {}
FuzzerInjectionPoint(125);
v105.toString = f106;
FuzzerInjectionPoint(126);
class C114 extends Set {

    [v105] = v105;

}
FuzzerInjectionPoint(129);
C114.prototype = C114;
FuzzerInjectionPoint(130);
C114.g = C114;