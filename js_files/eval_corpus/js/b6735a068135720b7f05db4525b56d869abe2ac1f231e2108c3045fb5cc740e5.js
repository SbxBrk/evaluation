
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    let v3 = "n";
FuzzerInjectionPoint(3);
    const v10 = {

        [55000](a5) {
FuzzerInjectionPoint(5);
            const v6 = %WasmStruct();
FuzzerInjectionPoint(6);
            v6[84] = v6;
FuzzerInjectionPoint(7);
            55000 & v3.length;
FuzzerInjectionPoint(8);
            v3 &= v3;
FuzzerInjectionPoint(9);
            55000 instanceof a5;
FuzzerInjectionPoint(10);
            return a5;
FuzzerInjectionPoint(11);
        },

        c: v3,

        e: 55000,

        b: 55000,

    };
FuzzerInjectionPoint(16);
    return v10;
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
const v11 = f0();
FuzzerInjectionPoint(19);
const v12 = f0();
FuzzerInjectionPoint(20);
const v13 = f0();
FuzzerInjectionPoint(21);
[[[v12],v12,f0,v11],v11,v13];
FuzzerInjectionPoint(22);
new Set();
FuzzerInjectionPoint(23);
function f22() {
FuzzerInjectionPoint(24);
}
FuzzerInjectionPoint(25);
function f23() {
FuzzerInjectionPoint(26);
    return f22;
FuzzerInjectionPoint(27);
}
FuzzerInjectionPoint(28);
const v24 = [f22];
FuzzerInjectionPoint(29);
const v25 = [v24];
FuzzerInjectionPoint(30);
[v24,v24,f22];
FuzzerInjectionPoint(31);
class C27 extends f23 {

    static 268435441 = v25;

    2588481671;

    static #a;

    get h() {
FuzzerInjectionPoint(36);
        const v29 = %WasmArray();
FuzzerInjectionPoint(37);
        Math.asin(f22);
FuzzerInjectionPoint(38);
        !v29;
FuzzerInjectionPoint(39);
        Math.clz32(13);
FuzzerInjectionPoint(40);
        Math.cosh(13);
FuzzerInjectionPoint(41);
        return 2147483647;
FuzzerInjectionPoint(42);
    }

}
FuzzerInjectionPoint(44);
new C27();
FuzzerInjectionPoint(45);
new C27();
FuzzerInjectionPoint(46);
new C27();
FuzzerInjectionPoint(47);
new Int8Array(f22);
FuzzerInjectionPoint(48);
const v51 = new Uint32Array(3127);
FuzzerInjectionPoint(49);
const v54 = new BigInt64Array(2455);
FuzzerInjectionPoint(50);
function f55() {
FuzzerInjectionPoint(51);
    return v51;
FuzzerInjectionPoint(52);
}
FuzzerInjectionPoint(53);
function f56(a57, a58, a59, a60) {
FuzzerInjectionPoint(54);
    const v71 = {

        get g() {
FuzzerInjectionPoint(56);
            const v65 = 3 || 6;
FuzzerInjectionPoint(57);
            !this;
FuzzerInjectionPoint(58);
            Math.sqrt(Uint32Array);
FuzzerInjectionPoint(59);
            6 >>> 3;
FuzzerInjectionPoint(60);
            Math.log(6);
FuzzerInjectionPoint(61);
            return v65 || v65;
FuzzerInjectionPoint(62);
        },

    };
FuzzerInjectionPoint(64);
    return a60;
FuzzerInjectionPoint(65);
}
FuzzerInjectionPoint(66);
let v72 = f56(256, 256, v54, v51);
FuzzerInjectionPoint(67);
f56(2455, 3127, BigInt64Array, v72);
FuzzerInjectionPoint(68);
f56(3127, 256, f56, 2455);
FuzzerInjectionPoint(69);
const v75 = f55();
FuzzerInjectionPoint(70);
%PrepareFunctionForOptimization(f55);
FuzzerInjectionPoint(71);
f55();
FuzzerInjectionPoint(72);
const v77 = f55();
FuzzerInjectionPoint(73);
%OptimizeMaglevOnNextCall(f55);
FuzzerInjectionPoint(74);
let v78 = f55();
FuzzerInjectionPoint(75);
[v72,v78,...BigInt64Array] = v75;
FuzzerInjectionPoint(76);
new Uint32Array(v77, 2455, v78);
FuzzerInjectionPoint(77);
new Date();