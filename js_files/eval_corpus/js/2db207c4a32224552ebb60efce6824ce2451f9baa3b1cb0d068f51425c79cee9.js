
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
        Math.asin(f0);
FuzzerInjectionPoint(16);
        !v7;
FuzzerInjectionPoint(17);
        Math.clz32(13);
FuzzerInjectionPoint(18);
        Math.cosh(13);
FuzzerInjectionPoint(19);
        return 2147483647;
FuzzerInjectionPoint(20);
    }

}
FuzzerInjectionPoint(22);
new C5();
FuzzerInjectionPoint(23);
new C5();
FuzzerInjectionPoint(24);
new C5();
FuzzerInjectionPoint(25);
new Int8Array(f0);
FuzzerInjectionPoint(26);
const v29 = new Uint32Array(3127);
FuzzerInjectionPoint(27);
const v32 = new BigInt64Array(2455);
FuzzerInjectionPoint(28);
function f33() {
FuzzerInjectionPoint(29);
    return v29;
FuzzerInjectionPoint(30);
}
FuzzerInjectionPoint(31);
function f34(a35, a36, a37, a38) {
FuzzerInjectionPoint(32);
    const v49 = {

        get g() {
FuzzerInjectionPoint(34);
            const v43 = 3 || 6;
FuzzerInjectionPoint(35);
            !this;
FuzzerInjectionPoint(36);
            Math.sqrt(Uint32Array);
FuzzerInjectionPoint(37);
            6 >>> 3;
FuzzerInjectionPoint(38);
            Math.log(6);
FuzzerInjectionPoint(39);
            return v43 || v43;
FuzzerInjectionPoint(40);
        },

    };
FuzzerInjectionPoint(42);
    return a38;
FuzzerInjectionPoint(43);
}
FuzzerInjectionPoint(44);
let v50 = f34(256, 256, v32, v29);
FuzzerInjectionPoint(45);
f34(2455, 3127, BigInt64Array, v50);
FuzzerInjectionPoint(46);
f34(3127, 256, f34, 2455);
FuzzerInjectionPoint(47);
const v53 = f33();
FuzzerInjectionPoint(48);
%PrepareFunctionForOptimization(f33);
FuzzerInjectionPoint(49);
f33();
FuzzerInjectionPoint(50);
const v55 = f33();
FuzzerInjectionPoint(51);
%OptimizeMaglevOnNextCall(f33);
FuzzerInjectionPoint(52);
let v56 = f33();
FuzzerInjectionPoint(53);
[v50,v56,...BigInt64Array] = v53;
FuzzerInjectionPoint(54);
new Uint32Array(v55, 2455, v56);
FuzzerInjectionPoint(55);
new Date();