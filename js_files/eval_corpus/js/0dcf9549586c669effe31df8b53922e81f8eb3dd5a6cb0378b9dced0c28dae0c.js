
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C3 {

    #a;

}
FuzzerInjectionPoint(4);
new C3();
FuzzerInjectionPoint(5);
const v5 = C3.__lookupSetter__;
FuzzerInjectionPoint(6);
try { new v5(); } catch (e) {}
FuzzerInjectionPoint(7);
const v7 = new C3();
FuzzerInjectionPoint(8);
const v8 = v7.constructor;
FuzzerInjectionPoint(9);
try { new v8(); } catch (e) {}
FuzzerInjectionPoint(10);
const v10 = new C3();
FuzzerInjectionPoint(11);
function f11() {
FuzzerInjectionPoint(12);
    return 128;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
class C12 extends C3 {

    [f11] = -5423;

    f;

    static a;

    static f = "isConcatSpreadable";

    [v10] = C12;

    c;

    176;

}
FuzzerInjectionPoint(23);
C12.name = C12;
FuzzerInjectionPoint(24);
new C12();
FuzzerInjectionPoint(25);
const v14 = new C12();
FuzzerInjectionPoint(26);
v14[176] = v14;
FuzzerInjectionPoint(27);
const v15 = new C12();
FuzzerInjectionPoint(28);
v15[176] = v15;
FuzzerInjectionPoint(29);
function f16() {
FuzzerInjectionPoint(30);
    -4294967295 * -4294967295;
FuzzerInjectionPoint(31);
    try {
FuzzerInjectionPoint(32);
        (-4294967295).trunc();
FuzzerInjectionPoint(33);
    } catch(e20) {
FuzzerInjectionPoint(34);
        const v21 = e20?.constructor;
FuzzerInjectionPoint(35);
        try { new v21(); } catch (e) {}
FuzzerInjectionPoint(36);
        const v23 = e20.name;
FuzzerInjectionPoint(37);
        try { v23.toLocaleUpperCase(); } catch (e) {}
FuzzerInjectionPoint(38);
        try { v23.sub(); } catch (e) {}
FuzzerInjectionPoint(39);
        const v26 = v23.localeCompare();
FuzzerInjectionPoint(40);
        v26 >>> v26;
FuzzerInjectionPoint(41);
        -v26;
FuzzerInjectionPoint(42);
    }
FuzzerInjectionPoint(43);
    return {};
FuzzerInjectionPoint(44);
}
FuzzerInjectionPoint(45);
f16();
FuzzerInjectionPoint(46);
f16();
FuzzerInjectionPoint(47);
%OptimizeMaglevOnNextCall(f16);
FuzzerInjectionPoint(48);
const v32 = delete C3[v10];
FuzzerInjectionPoint(49);
v32 || v32;
FuzzerInjectionPoint(50);
const v36 = { maxByteLength: 225 };
FuzzerInjectionPoint(51);
const v38 = new SharedArrayBuffer(64);
FuzzerInjectionPoint(52);
try { Float32Array.from(v15); } catch (e) {}
FuzzerInjectionPoint(53);
Float32Array.prototype = Float32Array;
FuzzerInjectionPoint(54);
const v41 = new Float32Array(v38);
FuzzerInjectionPoint(55);
v41[8] = v41;
FuzzerInjectionPoint(56);
v41[2] = v41;
FuzzerInjectionPoint(57);
f16().b;