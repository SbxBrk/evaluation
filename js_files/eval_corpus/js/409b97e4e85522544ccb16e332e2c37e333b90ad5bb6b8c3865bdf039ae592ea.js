
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-2.0,1.0,-392688.5594786573,-1000000000000.0,0.7517069891609769,1.7976931348623157e+308];
FuzzerInjectionPoint(2);
const v1 = [0.02930574731895086,2.0,-138.60520057458575,-1000000000000.0,5.0,4.0,801.167424220981,-739839.3427518657];
FuzzerInjectionPoint(3);
const v2 = [2.529565249354757,1.7976931348623157e+308,-5.918752606774669,-Infinity,-506.018159052259,-435.79826577063784,0.0];
FuzzerInjectionPoint(4);
function f3(a4, a5) {
FuzzerInjectionPoint(5);
    return { h: v0, b: v1 };
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
const v7 = f3(v0, v0);
FuzzerInjectionPoint(8);
class C8 {

    static h = f3;

    e = v7;

    static e = f3;

}
FuzzerInjectionPoint(13);
new C8();
FuzzerInjectionPoint(14);
new C8();
FuzzerInjectionPoint(15);
const v11 = new C8();
FuzzerInjectionPoint(16);
const v13 = f3(v0, f3(v2, v0));
FuzzerInjectionPoint(17);
function F14(a16) {
FuzzerInjectionPoint(18);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(19);
    this.b = v1;
FuzzerInjectionPoint(20);
}
FuzzerInjectionPoint(21);
new F14(v0);
FuzzerInjectionPoint(22);
const v18 = new F14(v0);
FuzzerInjectionPoint(23);
const v19 = new F14(v2);
FuzzerInjectionPoint(24);
const v21 = [v19];
FuzzerInjectionPoint(25);
const v22 = [v19];
FuzzerInjectionPoint(26);
const v23 = [v19,F14];
FuzzerInjectionPoint(27);
const v24 = v7[v23];
FuzzerInjectionPoint(28);
let v25;
FuzzerInjectionPoint(29);
try { v25 = v24(v2, v22); } catch (e) {}
FuzzerInjectionPoint(30);
try {
FuzzerInjectionPoint(31);
    f3([v23,v22,v21,v0,v2], f3);
FuzzerInjectionPoint(32);
} catch(e31) {
FuzzerInjectionPoint(33);
}
FuzzerInjectionPoint(34);
v2.toString = v13[v13];
FuzzerInjectionPoint(35);
v18 | v13;
FuzzerInjectionPoint(36);
try {
FuzzerInjectionPoint(37);
    new F14(v7);
FuzzerInjectionPoint(38);
} catch(e37) {
FuzzerInjectionPoint(39);
}
FuzzerInjectionPoint(40);
const v39 = new WeakMap();
FuzzerInjectionPoint(41);
class C40 {

    constructor(a42, a43) {
FuzzerInjectionPoint(43);
        v11[4];
FuzzerInjectionPoint(44);
        const v45 = %WasmStruct();
FuzzerInjectionPoint(45);
        v11[4294967296];
FuzzerInjectionPoint(46);
        const v50 = {

            b: v1,

            [f3]: v25,

            a: F14,

            [a42]: -9,

            f: v23,

            execution: "sync",

            type: "minor",

        };
FuzzerInjectionPoint(55);
        gc(v50);
FuzzerInjectionPoint(56);
        v39.set(v39).set(this);
FuzzerInjectionPoint(57);
    }

    static set f(a55) {
FuzzerInjectionPoint(59);
        try {
FuzzerInjectionPoint(60);
            f3(v39, this);
FuzzerInjectionPoint(61);
        } catch(e57) {
FuzzerInjectionPoint(62);
        }
FuzzerInjectionPoint(63);
    }

}
FuzzerInjectionPoint(65);
const v58 = new C40(v39, C40);
FuzzerInjectionPoint(66);
const v59 = v58.constructor;
FuzzerInjectionPoint(67);
new v59(v59);
FuzzerInjectionPoint(68);
new C40();
FuzzerInjectionPoint(69);
const v62 = new C40();
FuzzerInjectionPoint(70);
const t69 = v62.constructor;
FuzzerInjectionPoint(71);
new t69();