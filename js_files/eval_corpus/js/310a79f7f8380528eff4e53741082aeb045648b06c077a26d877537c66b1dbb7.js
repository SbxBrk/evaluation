
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v1 = 65536;
FuzzerInjectionPoint(2);
[65535,255];
FuzzerInjectionPoint(3);
[-3];
FuzzerInjectionPoint(4);
function f16() {
FuzzerInjectionPoint(5);
    const v22 = {

        get b() {
FuzzerInjectionPoint(7);
            return f16;
FuzzerInjectionPoint(8);
        },

        d: 0.49564533636201014,

        get f() {
FuzzerInjectionPoint(11);
            let v20 = new Float32Array(9, 129, 9);
FuzzerInjectionPoint(12);
            ({"buffer":v20,"byteLength":v1,} = v20);
FuzzerInjectionPoint(13);
            const v21 = %WasmStruct();
FuzzerInjectionPoint(14);
            return v1;
FuzzerInjectionPoint(15);
        },

    };
FuzzerInjectionPoint(17);
    return f16;
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
const v23 = f16();
FuzzerInjectionPoint(20);
f16();
FuzzerInjectionPoint(21);
const v26 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(22);
function f27(a28, a29) {
FuzzerInjectionPoint(23);
    v23();
FuzzerInjectionPoint(24);
    %PrepareFunctionForOptimization(v23);
FuzzerInjectionPoint(25);
    v23();
FuzzerInjectionPoint(26);
    v23();
FuzzerInjectionPoint(27);
    %OptimizeFunctionOnNextCall(v23);
FuzzerInjectionPoint(28);
    v23();
FuzzerInjectionPoint(29);
    return a29;
FuzzerInjectionPoint(30);
}
FuzzerInjectionPoint(31);
v26.toString = f27;
FuzzerInjectionPoint(32);
class C34 extends Set {

    [v26] = v26;

}
FuzzerInjectionPoint(35);
new C34();
FuzzerInjectionPoint(36);
new C34();
FuzzerInjectionPoint(37);
const v37 = new Float32Array(129);
FuzzerInjectionPoint(38);
v37[65] = v37;
FuzzerInjectionPoint(39);
function F38(a40, a41, a42) {
FuzzerInjectionPoint(40);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(41);
    this.c = a40;
FuzzerInjectionPoint(42);
}
FuzzerInjectionPoint(43);
new F38(Infinity, 10000, -1.2286122503867246e+308);
FuzzerInjectionPoint(44);
new F38(0.0, v1, 0.0);
FuzzerInjectionPoint(45);
new F38(0.0, 6, 0.0);
FuzzerInjectionPoint(46);
~74;
FuzzerInjectionPoint(47);
new Float32Array(44);
FuzzerInjectionPoint(48);
const v54 = Array(122);
FuzzerInjectionPoint(49);
v54.c = Infinity;
FuzzerInjectionPoint(50);
v54.d = v54;
FuzzerInjectionPoint(51);
const v55 = [-1000000000000.0,2.0,-1e-15,-5.0050640670918645];
FuzzerInjectionPoint(52);
[3.0,-4.0,1.7976931348623157e+308,-1.0,-7.081833756406592];
FuzzerInjectionPoint(53);
const v57 = [-596992.2717851705,1.3656356845740762e+308];
FuzzerInjectionPoint(54);
function f59(a60, a61) {
FuzzerInjectionPoint(55);
    Object.defineProperty(a60, 82, { writable: true, enumerable: true, value: 247 });
FuzzerInjectionPoint(56);
    return { __proto__: v54 };
FuzzerInjectionPoint(57);
}
FuzzerInjectionPoint(58);
const v63 = f59(v57);
FuzzerInjectionPoint(59);
v63.h = v63;
FuzzerInjectionPoint(60);
f59(v54);
FuzzerInjectionPoint(61);
const v65 = f59(v55);
FuzzerInjectionPoint(62);
v65.c = v65;