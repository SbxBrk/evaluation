
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
}
FuzzerInjectionPoint(3);
function f1() {
FuzzerInjectionPoint(4);
    return f0;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
class C4 {

    g;

    h = "1073741823";

    123;

    c = -4.221877022850638;

}
FuzzerInjectionPoint(12);
new C4();
FuzzerInjectionPoint(13);
const v6 = [f0];
FuzzerInjectionPoint(14);
const v7 = [v6];
FuzzerInjectionPoint(15);
[v6,v6,f0];
FuzzerInjectionPoint(16);
class C9 extends f1 {

    static 268435441 = v7;

    2588481671;

    static #a;

    get h() {
FuzzerInjectionPoint(21);
        const v11 = %WasmArray();
FuzzerInjectionPoint(22);
        let v15 = "-128";
FuzzerInjectionPoint(23);
        v15--;
FuzzerInjectionPoint(24);
        class C18 {

            static 5;

            valueOf(a20) {
FuzzerInjectionPoint(27);
            }

            static 536870887 = WeakMap;

        }
FuzzerInjectionPoint(30);
        f0(Math, Math, this, C9);
FuzzerInjectionPoint(31);
        try {
FuzzerInjectionPoint(32);
            new f1();
FuzzerInjectionPoint(33);
        } catch(e24) {
FuzzerInjectionPoint(34);
        }
FuzzerInjectionPoint(35);
        const v26 = new constructor();
FuzzerInjectionPoint(36);
        Object.defineProperty(v26, 9, { writable: true, enumerable: true, value: 247 });
FuzzerInjectionPoint(37);
        class C28 {

        }
FuzzerInjectionPoint(39);
        const v29 = new C28();
FuzzerInjectionPoint(40);
        for (let v30 = 0; v30 < 32; v30++) {
FuzzerInjectionPoint(41);
            v29["p" + v30] = v30;
FuzzerInjectionPoint(42);
        }
FuzzerInjectionPoint(43);
        const v35 = Math.asin(f0);
FuzzerInjectionPoint(44);
        Object.defineProperty(this, 9, { configurable: true, enumerable: true, value: 15 });
FuzzerInjectionPoint(45);
        return v35;
FuzzerInjectionPoint(46);
        super.c = this;
FuzzerInjectionPoint(47);
        f0();
FuzzerInjectionPoint(48);
        !v11;
FuzzerInjectionPoint(49);
        (-1.5142589953524457).clz32(13);
FuzzerInjectionPoint(50);
        Math.cosh(13);
FuzzerInjectionPoint(51);
        return 2147483647;
FuzzerInjectionPoint(52);
    }

}
FuzzerInjectionPoint(54);
new C9();
FuzzerInjectionPoint(55);
new C9();
FuzzerInjectionPoint(56);
const v45 = new C9();
FuzzerInjectionPoint(57);
const v51 = new Int8Array(f0);
FuzzerInjectionPoint(58);
const v54 = new WeakSet();
FuzzerInjectionPoint(59);
function f55(a56, a57) {
FuzzerInjectionPoint(60);
    const v58 = {

        f: WeakSet,

        e: v54,

        [a56]: a56,

        d: WeakSet,

        [v54]: a57,

        c: v54,

        h: a56,

        [a57]: v54,

        b: v54,

        g: a56,

        ...a57,

    };
FuzzerInjectionPoint(73);
    return v58;
FuzzerInjectionPoint(74);
}
FuzzerInjectionPoint(75);
const v60 = new Uint32Array(3127);
FuzzerInjectionPoint(76);
const v63 = new BigInt64Array(f1);
FuzzerInjectionPoint(77);
function f64() {
FuzzerInjectionPoint(78);
    return v60;
FuzzerInjectionPoint(79);
}
FuzzerInjectionPoint(80);
function f65(a66, a67, a68, a69) {
FuzzerInjectionPoint(81);
    const v90 = {

        get g() {
FuzzerInjectionPoint(83);
            const t0 = [[]];
FuzzerInjectionPoint(84);
            t0.length %= 2455;
FuzzerInjectionPoint(85);
            function f78(a79, a80, a81) {
FuzzerInjectionPoint(86);
                const v82 = {

                    3947: a79,

                    [1467691842n]: a79,

                    68: a80,

                    256: -65536n,

                    [a79]: "exec",

                };
FuzzerInjectionPoint(93);
            }
FuzzerInjectionPoint(94);
            const v84 = 3 || 6;
FuzzerInjectionPoint(95);
            !v84;
FuzzerInjectionPoint(96);
            Math.sqrt(Uint32Array);
FuzzerInjectionPoint(97);
            6 >>> 3;
FuzzerInjectionPoint(98);
            Math.log(6);
FuzzerInjectionPoint(99);
            return v84 || v84;
FuzzerInjectionPoint(100);
        },

    };
FuzzerInjectionPoint(102);
    return a69;
FuzzerInjectionPoint(103);
}
FuzzerInjectionPoint(104);
const v95 = -4 | 256;
FuzzerInjectionPoint(105);
Math.log1p(v63);
FuzzerInjectionPoint(106);
~v45;
FuzzerInjectionPoint(107);
~v51;
FuzzerInjectionPoint(108);
Math.cbrt(-9.33170269049412e+307);
FuzzerInjectionPoint(109);
Math.cbrt(v45);
FuzzerInjectionPoint(110);
v95 >>> -9.33170269049412e+307;
FuzzerInjectionPoint(111);
let v102 = f65(256, 256, v63, v60);
FuzzerInjectionPoint(112);
function f106(a107, a108, a109) {
FuzzerInjectionPoint(113);
    const v110 = {

        3947: a107,

        [1467691842n]: a107,

        68: a108,

        256: -65536n,

        [a107]: "exec",

    };
FuzzerInjectionPoint(120);
}
FuzzerInjectionPoint(121);
f65(2455, 3127, BigInt64Array, v102);
FuzzerInjectionPoint(122);
f65(3127, 256, f65, 2455);
FuzzerInjectionPoint(123);
const v113 = f64();
FuzzerInjectionPoint(124);
%PrepareFunctionForOptimization(f64);
FuzzerInjectionPoint(125);
f64();
FuzzerInjectionPoint(126);
const v115 = f64();
FuzzerInjectionPoint(127);
%OptimizeMaglevOnNextCall(f64);
FuzzerInjectionPoint(128);
let v116 = f64();
FuzzerInjectionPoint(129);
[v102,v116,...BigInt64Array] = v113;
FuzzerInjectionPoint(130);
new Uint32Array(v115, 2455, v116);
FuzzerInjectionPoint(131);
new Date();