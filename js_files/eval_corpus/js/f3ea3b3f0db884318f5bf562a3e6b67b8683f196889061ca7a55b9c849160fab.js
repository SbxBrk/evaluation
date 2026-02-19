
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
[-195.9747112704382,NaN,639.4777101822372,-0.0,0.02378792146182207];
FuzzerInjectionPoint(2);
[-618929.749422007,-1.762852864883878e+308,1.7976931348623157e+308,0.0,-3.0,2.0,976.8239069974177,1e-15];
FuzzerInjectionPoint(3);
[5.0,4.0];
FuzzerInjectionPoint(4);
new Int16Array(1655);
FuzzerInjectionPoint(5);
new BigUint64Array(241);
FuzzerInjectionPoint(6);
new Float64Array(16);
FuzzerInjectionPoint(7);
function f12() {
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
function f13() {
FuzzerInjectionPoint(10);
    return f12;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
const v14 = [f12];
FuzzerInjectionPoint(13);
const v15 = [v14];
FuzzerInjectionPoint(14);
[v14,v14,f12];
FuzzerInjectionPoint(15);
class C17 extends f13 {

    static 268435441 = v15;

    2588481671;

    static #a;

    get h() {
FuzzerInjectionPoint(20);
        const v19 = %WasmArray();
FuzzerInjectionPoint(21);
        Math.asin(f12);
FuzzerInjectionPoint(22);
        !v19;
FuzzerInjectionPoint(23);
        Math.clz32(13);
FuzzerInjectionPoint(24);
        Math.cosh(13);
FuzzerInjectionPoint(25);
        return 2147483647;
FuzzerInjectionPoint(26);
    }

}
FuzzerInjectionPoint(28);
new C17();
FuzzerInjectionPoint(29);
new C17();
FuzzerInjectionPoint(30);
new C17();
FuzzerInjectionPoint(31);
new Int8Array(f12);
FuzzerInjectionPoint(32);
const v41 = new Uint32Array(3127);
FuzzerInjectionPoint(33);
const v44 = new BigInt64Array(2455);
FuzzerInjectionPoint(34);
function f45() {
FuzzerInjectionPoint(35);
    return v41;
FuzzerInjectionPoint(36);
}
FuzzerInjectionPoint(37);
function f46(a47, a48, a49, a50) {
FuzzerInjectionPoint(38);
    const v61 = {

        get g() {
FuzzerInjectionPoint(40);
            const v55 = 3 || 6;
FuzzerInjectionPoint(41);
            !this;
FuzzerInjectionPoint(42);
            Math.sqrt(Uint32Array);
FuzzerInjectionPoint(43);
            6 >>> 3;
FuzzerInjectionPoint(44);
            Math.log(6);
FuzzerInjectionPoint(45);
            return v55 || v55;
FuzzerInjectionPoint(46);
        },

    };
FuzzerInjectionPoint(48);
    return a50;
FuzzerInjectionPoint(49);
}
FuzzerInjectionPoint(50);
let v62 = f46(256, 256, v44, v41);
FuzzerInjectionPoint(51);
f46(2455, 3127, BigInt64Array, v62);
FuzzerInjectionPoint(52);
f46(3127, 256, f46, 2455);
FuzzerInjectionPoint(53);
const v65 = f45();
FuzzerInjectionPoint(54);
%PrepareFunctionForOptimization(f45);
FuzzerInjectionPoint(55);
f45();
FuzzerInjectionPoint(56);
f45();
FuzzerInjectionPoint(57);
%OptimizeMaglevOnNextCall(f45);
FuzzerInjectionPoint(58);
let v68 = f45();
FuzzerInjectionPoint(59);
[v62,v68,...BigInt64Array] = v65;