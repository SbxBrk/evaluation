
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v10 = {

        __proto__: "number",

        ["number"]: "number",

        set b(a5) {
FuzzerInjectionPoint(6);
            const v6 = %WasmArray();
FuzzerInjectionPoint(7);
            class C9 extends Array {

            }
FuzzerInjectionPoint(9);
        },

        c: -9,

        [-9]: "number",

        [2.2250738585072014e-308]: -9,

        b: 2.2250738585072014e-308,

        8: -9,

    };
FuzzerInjectionPoint(16);
    return v10;
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
f0();
FuzzerInjectionPoint(19);
f0();
FuzzerInjectionPoint(20);
const v13 = [65536,1073741824,717367207,268435456,-536870912,14,-2,-2147483648,6];
FuzzerInjectionPoint(21);
[1073741824,-5];
FuzzerInjectionPoint(22);
[15634,10000,-9007199254740990,1133753461,-256,-232878881,194188772,16,359221688,268435456];
FuzzerInjectionPoint(23);
class C16 {

    b = v13;

    static e;

    d;

    h = f0;

    2463;

}
FuzzerInjectionPoint(30);
new C16();
FuzzerInjectionPoint(31);
const v18 = /i(x)(x)(x)(x)(x)(x)(x)(x)(x)(x)\11/dsgi;
FuzzerInjectionPoint(32);
function F19(a21, a22) {
FuzzerInjectionPoint(33);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(34);
    a21.g = a21;
FuzzerInjectionPoint(35);
    const v23 = a21.ignoreCase;
FuzzerInjectionPoint(36);
    const v24 = this.constructor;
FuzzerInjectionPoint(37);
    try { new v24(this); } catch (e) {}
FuzzerInjectionPoint(38);
    const v26 = a21.constructor;
FuzzerInjectionPoint(39);
    try { v26(a22, v23, v24); } catch (e) {}
FuzzerInjectionPoint(40);
}
FuzzerInjectionPoint(41);
new F19(v18);
FuzzerInjectionPoint(42);
class C32 {

}
FuzzerInjectionPoint(44);
class C39 {

}
FuzzerInjectionPoint(46);
function f41(a42) {
FuzzerInjectionPoint(47);
    a42 >>> a42;
FuzzerInjectionPoint(48);
    const v49 = {

        f: a42,

        [-4294967295](a45) {
FuzzerInjectionPoint(51);
        },

        set g(a47) {
FuzzerInjectionPoint(53);
            super.max(a47, C32, a42);
FuzzerInjectionPoint(54);
        },

    };
FuzzerInjectionPoint(56);
    return "a";
FuzzerInjectionPoint(57);
}
FuzzerInjectionPoint(58);
f41();
FuzzerInjectionPoint(59);
f41();
FuzzerInjectionPoint(60);
%OptimizeFunctionOnNextCall(f41);