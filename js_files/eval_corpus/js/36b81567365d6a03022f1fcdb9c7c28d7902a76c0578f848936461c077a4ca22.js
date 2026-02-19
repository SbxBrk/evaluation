
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C4 {

    c = null;

    static [null] = -2147483649;

    set a(a6) {
FuzzerInjectionPoint(5);
        this[-2147483649] = a6;
FuzzerInjectionPoint(6);
        gc({ execution: "async", type: "minor" });
FuzzerInjectionPoint(7);
    }

}
FuzzerInjectionPoint(9);
new C4();
FuzzerInjectionPoint(10);
const v14 = new C4();
FuzzerInjectionPoint(11);
const v15 = [C4,-1218716975];
FuzzerInjectionPoint(12);
[-1218716975,v15,-2147483649,14];
FuzzerInjectionPoint(13);
const v17 = [v15];
FuzzerInjectionPoint(14);
function F18(a20, a21, a22) {
FuzzerInjectionPoint(15);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(16);
    this.c = a21;
FuzzerInjectionPoint(17);
    this.d = a20;
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
new F18(v14, C4, v17);
FuzzerInjectionPoint(20);
new F18(v14, v17, v15);
FuzzerInjectionPoint(21);
new F18();
FuzzerInjectionPoint(22);
class C29 {

    m(a31, a32) {
FuzzerInjectionPoint(24);
        a32 -= 16;
FuzzerInjectionPoint(25);
        return 16;
FuzzerInjectionPoint(26);
    }

    static a;

    static #toString(a34) {
FuzzerInjectionPoint(29);
        try {
FuzzerInjectionPoint(30);
            ("number").slice();
FuzzerInjectionPoint(31);
        } catch(e36) {
FuzzerInjectionPoint(32);
        }
FuzzerInjectionPoint(33);
        a34 = "number";
FuzzerInjectionPoint(34);
        return "number";
FuzzerInjectionPoint(35);
    }

}
FuzzerInjectionPoint(37);
let v37;
FuzzerInjectionPoint(38);
try { v37 = C29(); } catch (e) {}
FuzzerInjectionPoint(39);
C29.constructor;
FuzzerInjectionPoint(40);
[-14,65535,-3,7,-9223372036854775808,255,1024,-9,-9223372036854775807,396604583];
FuzzerInjectionPoint(41);
const v42 = new Int32Array();
FuzzerInjectionPoint(42);
v42[166];
FuzzerInjectionPoint(43);
for (let v46 = 0; v46 < 50; v46++) {
FuzzerInjectionPoint(44);
}
FuzzerInjectionPoint(45);
function f47() {
FuzzerInjectionPoint(46);
    gc();
FuzzerInjectionPoint(47);
}
FuzzerInjectionPoint(48);
f47();
FuzzerInjectionPoint(49);
function f51() {
FuzzerInjectionPoint(50);
    const v53 = { a: -4294967295 };
FuzzerInjectionPoint(51);
    let v54 = 4294967297;
FuzzerInjectionPoint(52);
    v54--;
FuzzerInjectionPoint(53);
    let v57 = "function";
FuzzerInjectionPoint(54);
    const v58 = v57.slice(v57);
FuzzerInjectionPoint(55);
    const v59 = v58?.trimRight;
FuzzerInjectionPoint(56);
    try { new v59(); } catch (e) {}
FuzzerInjectionPoint(57);
    const v62 = v54 >>> v58;
FuzzerInjectionPoint(58);
    v57.f = v58;
FuzzerInjectionPoint(59);
    let v63;
FuzzerInjectionPoint(60);
    try { v63 = new v58("xvnXh", v62, 128, "xvnXh"); } catch (e) {}
FuzzerInjectionPoint(61);
    v63 ?? v63;
FuzzerInjectionPoint(62);
    let [,,v65] = v58;
FuzzerInjectionPoint(63);
    v65 == v65;
FuzzerInjectionPoint(64);
    v54 = 128;
FuzzerInjectionPoint(65);
    const v67 = ("xvnXh").small();
FuzzerInjectionPoint(66);
    const v68 = ("xvnXh").c;
FuzzerInjectionPoint(67);
    v68 ?? v68;
FuzzerInjectionPoint(68);
    try { new v68(); } catch (e) {}
FuzzerInjectionPoint(69);
    const v73 = 1.2010262472965243e+308 - 1.2010262472965243e+308;
FuzzerInjectionPoint(70);
    const t68 = 128;
FuzzerInjectionPoint(71);
    t68[4] = v67;
FuzzerInjectionPoint(72);
    -Infinity;
FuzzerInjectionPoint(73);
    const v76 = ("xvnXh")[3992];
FuzzerInjectionPoint(74);
    v76 ?? v76;
FuzzerInjectionPoint(75);
    -1.0 / -1.0;
FuzzerInjectionPoint(76);
    /[x\dz]/mvsg;
FuzzerInjectionPoint(77);
    const t73 = /kbiW/mvg;
FuzzerInjectionPoint(78);
    t73[268435440] = "m";
FuzzerInjectionPoint(79);
    0.5926063614698958 && 0.5926063614698958;
FuzzerInjectionPoint(80);
    Math.tan(v73);
FuzzerInjectionPoint(81);
    v57--;
FuzzerInjectionPoint(82);
    v53.a;
FuzzerInjectionPoint(83);
}
FuzzerInjectionPoint(84);
f51();
FuzzerInjectionPoint(85);
f51();
FuzzerInjectionPoint(86);
%OptimizeMaglevOnNextCall(f51);
FuzzerInjectionPoint(87);
f51();
FuzzerInjectionPoint(88);
const v92 = ([33178,-1538714954,-536870912,288788482,-4096]).indexOf;
FuzzerInjectionPoint(89);
v92[0] = v37;
FuzzerInjectionPoint(90);
v92.call(v92);
FuzzerInjectionPoint(91);
new ArrayBuffer();