
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C3 {

    m(a5, a6) {
FuzzerInjectionPoint(3);
        a6 -= 16;
FuzzerInjectionPoint(4);
        return 16;
FuzzerInjectionPoint(5);
    }

    static a;

    static #toString(a8) {
FuzzerInjectionPoint(8);
        try {
FuzzerInjectionPoint(9);
            ("number").slice(-268435456, -268435456);
FuzzerInjectionPoint(10);
        } catch(e10) {
FuzzerInjectionPoint(11);
        }
FuzzerInjectionPoint(12);
        a8 = "number";
FuzzerInjectionPoint(13);
        return "number";
FuzzerInjectionPoint(14);
    }

}
FuzzerInjectionPoint(16);
try { C3(); } catch (e) {}
FuzzerInjectionPoint(17);
C3.constructor;
FuzzerInjectionPoint(18);
[-14,65535,-3,7,-9223372036854775808,255,1024,-9,-9223372036854775807,396604583];
FuzzerInjectionPoint(19);
const v16 = new Int32Array(176);
FuzzerInjectionPoint(20);
v16[166];
FuzzerInjectionPoint(21);
const v20 = new Int8Array(64);
FuzzerInjectionPoint(22);
try { v20.some(64); } catch (e) {}
FuzzerInjectionPoint(23);
const v24 = new Uint8ClampedArray(2837);
FuzzerInjectionPoint(24);
v24[2328] = v24;
FuzzerInjectionPoint(25);
function f25() {
FuzzerInjectionPoint(26);
    const v27 = { a: -4294967295 };
FuzzerInjectionPoint(27);
    let v28 = 4294967297;
FuzzerInjectionPoint(28);
    v28--;
FuzzerInjectionPoint(29);
    128 + 128;
FuzzerInjectionPoint(30);
    let v32 = "function";
FuzzerInjectionPoint(31);
    const v33 = v32.slice(v32);
FuzzerInjectionPoint(32);
    const v34 = v33?.trimRight;
FuzzerInjectionPoint(33);
    try { new v34(); } catch (e) {}
FuzzerInjectionPoint(34);
    const v37 = v28 >>> v33;
FuzzerInjectionPoint(35);
    v32.f = v33;
FuzzerInjectionPoint(36);
    let v38;
FuzzerInjectionPoint(37);
    try { v38 = new v33("xvnXh", v37, 128, "xvnXh"); } catch (e) {}
FuzzerInjectionPoint(38);
    v38 ?? v38;
FuzzerInjectionPoint(39);
    let [,,v40] = v33;
FuzzerInjectionPoint(40);
    v40 == v40;
FuzzerInjectionPoint(41);
    v28 = 128;
FuzzerInjectionPoint(42);
    const v42 = ("xvnXh").small();
FuzzerInjectionPoint(43);
    const v43 = ("xvnXh").c;
FuzzerInjectionPoint(44);
    v43 ?? v43;
FuzzerInjectionPoint(45);
    try { new v43(); } catch (e) {}
FuzzerInjectionPoint(46);
    const v48 = 1.2010262472965243e+308 - 1.2010262472965243e+308;
FuzzerInjectionPoint(47);
    const t45 = 128;
FuzzerInjectionPoint(48);
    t45[4] = v42;
FuzzerInjectionPoint(49);
    -Infinity;
FuzzerInjectionPoint(50);
    const v51 = ("xvnXh")[3992];
FuzzerInjectionPoint(51);
    v51 ?? v51;
FuzzerInjectionPoint(52);
    -1.0 / -1.0;
FuzzerInjectionPoint(53);
    /[x\dz]/mvsg;
FuzzerInjectionPoint(54);
    const t50 = /kbiW/mvg;
FuzzerInjectionPoint(55);
    t50[268435440] = "m";
FuzzerInjectionPoint(56);
    0.5926063614698958 && 0.5926063614698958;
FuzzerInjectionPoint(57);
    Math.tan(v48);
FuzzerInjectionPoint(58);
    v32--;
FuzzerInjectionPoint(59);
    const v62 = v27.a;
FuzzerInjectionPoint(60);
    v62 - v62;
FuzzerInjectionPoint(61);
    v62 & v62;
FuzzerInjectionPoint(62);
}
FuzzerInjectionPoint(63);
f25();
FuzzerInjectionPoint(64);
f25();
FuzzerInjectionPoint(65);
%OptimizeMaglevOnNextCall(f25);
FuzzerInjectionPoint(66);
f25();