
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
const v2 = [f0];
FuzzerInjectionPoint(7);
const v3 = [v2];
FuzzerInjectionPoint(8);
[v2,v2,f0];
FuzzerInjectionPoint(9);
class C5 extends f1 {

    static 268435441 = v3;

    2588481671;

    static #a;

    get h() {
FuzzerInjectionPoint(14);
        const v7 = %WasmArray();
FuzzerInjectionPoint(15);
        f0(Math, Math, this, C5);
FuzzerInjectionPoint(16);
        try {
FuzzerInjectionPoint(17);
            new f1();
FuzzerInjectionPoint(18);
        } catch(e14) {
FuzzerInjectionPoint(19);
        }
FuzzerInjectionPoint(20);
        const v17 = Math.asin(f0);
FuzzerInjectionPoint(21);
        Object.defineProperty(this, 9, { configurable: true, enumerable: true, value: 15 });
FuzzerInjectionPoint(22);
        return v17;
FuzzerInjectionPoint(23);
        super.c = this;
FuzzerInjectionPoint(24);
        f0();
FuzzerInjectionPoint(25);
        !v7;
FuzzerInjectionPoint(26);
        (-1.5142589953524457).clz32(13);
FuzzerInjectionPoint(27);
        Math.cosh(13);
FuzzerInjectionPoint(28);
        return 2147483647;
FuzzerInjectionPoint(29);
    }

}
FuzzerInjectionPoint(31);
new C5();
FuzzerInjectionPoint(32);
new C5();
FuzzerInjectionPoint(33);
const v27 = new C5();
FuzzerInjectionPoint(34);
const v33 = new Int8Array(f0);
FuzzerInjectionPoint(35);
const v36 = new Uint32Array(3127);
FuzzerInjectionPoint(36);
const v39 = new BigInt64Array(f1);
FuzzerInjectionPoint(37);
function f40() {
FuzzerInjectionPoint(38);
    return v36;
FuzzerInjectionPoint(39);
}
FuzzerInjectionPoint(40);
function f41(a42, a43, a44, a45) {
FuzzerInjectionPoint(41);
    const v56 = {

        get g() {
FuzzerInjectionPoint(43);
            const v50 = 3 || 6;
FuzzerInjectionPoint(44);
            !v50;
FuzzerInjectionPoint(45);
            Math.sqrt(Uint32Array);
FuzzerInjectionPoint(46);
            6 >>> 3;
FuzzerInjectionPoint(47);
            Math.log(6);
FuzzerInjectionPoint(48);
            return v50 || v50;
FuzzerInjectionPoint(49);
        },

    };
FuzzerInjectionPoint(51);
    return a45;
FuzzerInjectionPoint(52);
}
FuzzerInjectionPoint(53);
const v61 = -4 | 256;
FuzzerInjectionPoint(54);
Math.log1p(v39);
FuzzerInjectionPoint(55);
~v27;
FuzzerInjectionPoint(56);
~v33;
FuzzerInjectionPoint(57);
Math.cbrt(-9.33170269049412e+307);
FuzzerInjectionPoint(58);
Math.cbrt(v27);
FuzzerInjectionPoint(59);
v61 >>> -9.33170269049412e+307;
FuzzerInjectionPoint(60);
let v68 = f41(256, 256, v39, v36);
FuzzerInjectionPoint(61);
f41(2455, 3127, BigInt64Array, v68);
FuzzerInjectionPoint(62);
f41(3127, 256, f41, 2455);
FuzzerInjectionPoint(63);
const v71 = f40();
FuzzerInjectionPoint(64);
%PrepareFunctionForOptimization(f40);
FuzzerInjectionPoint(65);
f40();
FuzzerInjectionPoint(66);
const v73 = f40();
FuzzerInjectionPoint(67);
%OptimizeMaglevOnNextCall(f40);
FuzzerInjectionPoint(68);
let v74 = f40();
FuzzerInjectionPoint(69);
[v68,v74,...BigInt64Array] = v71;
FuzzerInjectionPoint(70);
new Uint32Array(v73, 2455, v74);
FuzzerInjectionPoint(71);
new Date();