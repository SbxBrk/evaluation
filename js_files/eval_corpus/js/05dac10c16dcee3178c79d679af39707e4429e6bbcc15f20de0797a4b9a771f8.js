
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v1 = 1073741823;
FuzzerInjectionPoint(2);
const v2 = /abc?/musg;
FuzzerInjectionPoint(3);
const v3 = /ab\b\d\bcd/mvsgi;
FuzzerInjectionPoint(4);
function f4(a5, a6) {
FuzzerInjectionPoint(5);
    const v7 = a5.flags;
FuzzerInjectionPoint(6);
    const v8 = { 105: a5 };
FuzzerInjectionPoint(7);
    function f9(a10, a11) {
FuzzerInjectionPoint(8);
        return v3;
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    const v12 = v8[105];
FuzzerInjectionPoint(11);
    class C13 {

    }
FuzzerInjectionPoint(13);
    v12.constructor = f9;
FuzzerInjectionPoint(14);
    const v14 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

        0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

        0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

        0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

        0x01, 0x00,

    ])));
FuzzerInjectionPoint(20);
    function f15() {
FuzzerInjectionPoint(21);
        return v2;
FuzzerInjectionPoint(22);
    }
FuzzerInjectionPoint(23);
    function f18(a19, a20) {
FuzzerInjectionPoint(24);
        return v8;
FuzzerInjectionPoint(25);
    }
FuzzerInjectionPoint(26);
    function f21() {
FuzzerInjectionPoint(27);
        return v8;
FuzzerInjectionPoint(28);
    }
FuzzerInjectionPoint(29);
    Object.defineProperty(f21, "toString", { writable: true, configurable: true, enumerable: true, value: f18 });
FuzzerInjectionPoint(30);
    arguments[Symbol] = v14;
FuzzerInjectionPoint(31);
    try {
FuzzerInjectionPoint(32);
        v7.m(f15);
FuzzerInjectionPoint(33);
    } catch(e23) {
FuzzerInjectionPoint(34);
    }
FuzzerInjectionPoint(35);
    for (let i = 0; i < 5; i++) {
FuzzerInjectionPoint(36);
        v1 = -1147501948;
FuzzerInjectionPoint(37);
        Math.acos(60642);
FuzzerInjectionPoint(38);
    }
FuzzerInjectionPoint(39);
    return v12;
FuzzerInjectionPoint(40);
}
FuzzerInjectionPoint(41);
f4(v2);
FuzzerInjectionPoint(42);
f4(v2);
FuzzerInjectionPoint(43);
%OptimizeMaglevOnNextCall(f4);
FuzzerInjectionPoint(44);
f4(v3);