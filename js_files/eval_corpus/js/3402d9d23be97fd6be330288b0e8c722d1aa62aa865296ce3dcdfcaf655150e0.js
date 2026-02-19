
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C2 {

    get a() {
FuzzerInjectionPoint(3);
        const v4 = %WasmStruct();
FuzzerInjectionPoint(4);
        return "e";
FuzzerInjectionPoint(5);
    }

    #h = "symbol";

}
FuzzerInjectionPoint(8);
new C2();
FuzzerInjectionPoint(9);
new C2();
FuzzerInjectionPoint(10);
new C2();
FuzzerInjectionPoint(11);
function f9() {
FuzzerInjectionPoint(12);
    f9 += Int8Array;
FuzzerInjectionPoint(13);
    return gc();
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
160 + 160;
FuzzerInjectionPoint(16);
f9(f9, f9, f9);
FuzzerInjectionPoint(17);
new Uint32Array(2554);
FuzzerInjectionPoint(18);
Date();
FuzzerInjectionPoint(19);
(256).toString();
FuzzerInjectionPoint(20);
function f24() {
FuzzerInjectionPoint(21);
}
FuzzerInjectionPoint(22);
Math.asin(f24);
FuzzerInjectionPoint(23);
9007199254740992n * 9007199254740992n;
FuzzerInjectionPoint(24);
function f30() {
FuzzerInjectionPoint(25);
    function f31(a32) {
FuzzerInjectionPoint(26);
        a32 ?? a32;
FuzzerInjectionPoint(27);
        const v36 = {

            set b(a35) {
FuzzerInjectionPoint(29);
                Uint8ClampedArray.c = a32;
FuzzerInjectionPoint(30);
            },

        };
FuzzerInjectionPoint(32);
        return v36;
FuzzerInjectionPoint(33);
    }
FuzzerInjectionPoint(34);
    const v37 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

        0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

        0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

        0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

        0x01, 0x00,

    ])));
FuzzerInjectionPoint(40);
    v37.exports;
FuzzerInjectionPoint(41);
    f31();
FuzzerInjectionPoint(42);
    new Int32Array();
FuzzerInjectionPoint(43);
    return Uint8ClampedArray;
FuzzerInjectionPoint(44);
}
FuzzerInjectionPoint(45);
Array.fromAsync([-1.0]);
FuzzerInjectionPoint(46);
const v47 = -4294967295 != -4294967295;
FuzzerInjectionPoint(47);
v47 || v47;
FuzzerInjectionPoint(48);
f30();
FuzzerInjectionPoint(49);
f30();
FuzzerInjectionPoint(50);
const v52 = [-1120568281,44190,-10651,97612563,4294967295,8,-1014108854,4];
FuzzerInjectionPoint(51);
try { v52.findLastIndex(); } catch (e) {}
FuzzerInjectionPoint(52);
%OptimizeMaglevOnNextCall(f30);
FuzzerInjectionPoint(53);
f30();