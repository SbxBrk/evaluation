
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C3 {

    static ["h"];

    ["valueOf"] = "h";

    n(a5, a6) {
FuzzerInjectionPoint(5);
        ~"h";
FuzzerInjectionPoint(6);
        super["valueOf"] = this;
FuzzerInjectionPoint(7);
        return this;
FuzzerInjectionPoint(8);
    }

}
FuzzerInjectionPoint(10);
const v8 = new C3();
FuzzerInjectionPoint(11);
const v9 = new C3();
FuzzerInjectionPoint(12);
const v10 = new C3();
FuzzerInjectionPoint(13);
let v14 = 153;
FuzzerInjectionPoint(14);
v14 >> v14;
FuzzerInjectionPoint(15);
v14[11] = v14;
FuzzerInjectionPoint(16);
Uint32Array.prototype = Uint32Array;
FuzzerInjectionPoint(17);
function f19(a20, a21) {
FuzzerInjectionPoint(18);
    const v22 = v10.h;
FuzzerInjectionPoint(19);
    const v23 = %WasmStruct();
FuzzerInjectionPoint(20);
    a21.h;
FuzzerInjectionPoint(21);
    return v22;
FuzzerInjectionPoint(22);
}
FuzzerInjectionPoint(23);
f19(127, v8);
FuzzerInjectionPoint(24);
new Uint32Array("h");
FuzzerInjectionPoint(25);
Int8Array.length;
FuzzerInjectionPoint(26);
new Int8Array(1862);
FuzzerInjectionPoint(27);
3701 / 3701;
FuzzerInjectionPoint(28);
function f33() {
FuzzerInjectionPoint(29);
    const v35 = Math.sin(1862);
FuzzerInjectionPoint(30);
    v35 >> v35;
FuzzerInjectionPoint(31);
    Array(1862);
FuzzerInjectionPoint(32);
    const v41 = new Float32Array(Uint32Array);
FuzzerInjectionPoint(33);
    v41.includes(127);
FuzzerInjectionPoint(34);
    const v44 = ([11,-46062,11,8402])[3701];
FuzzerInjectionPoint(35);
    v44 ?? v44;
FuzzerInjectionPoint(36);
    a = Int32Array;
FuzzerInjectionPoint(37);
    const v49 = arguments?.constructor;
FuzzerInjectionPoint(38);
    try { new v49(C3); } catch (e) {}
FuzzerInjectionPoint(39);
    v14 >>>= arguments;
FuzzerInjectionPoint(40);
    return v9;
FuzzerInjectionPoint(41);
}
FuzzerInjectionPoint(42);
f33();
FuzzerInjectionPoint(43);
f33();
FuzzerInjectionPoint(44);
%OptimizeMaglevOnNextCall(f33);
FuzzerInjectionPoint(45);
const v53 = f33();
FuzzerInjectionPoint(46);
v53 ^ v53;