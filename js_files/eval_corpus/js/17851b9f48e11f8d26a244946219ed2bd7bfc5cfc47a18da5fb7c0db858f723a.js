
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f6(a7, a8, a9, a10) {
FuzzerInjectionPoint(2);
    const v11 = {

        b: a9,

        [a10]: "constructor",

        h: a8,

        ...a10,

        f: a10,

        [f6]: a9,

    };
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
f6("f", "f", "symbol");
FuzzerInjectionPoint(12);
let v16 = new WeakMap();
FuzzerInjectionPoint(13);
const v21 = new Uint8ClampedArray();
FuzzerInjectionPoint(14);
[0.5093363633504279,-2.220446049250313e-16,-770140.2550840684,-1.6419775390635512e+308,-1e-15,1.0,-3.0,-1.7435584940026449e+308];
FuzzerInjectionPoint(15);
[348.8277428642059];
FuzzerInjectionPoint(16);
function F25(a27, a28) {
FuzzerInjectionPoint(17);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(18);
    this.a = a28;
FuzzerInjectionPoint(19);
    this.g = a28;
FuzzerInjectionPoint(20);
}
FuzzerInjectionPoint(21);
new F25(Set);
FuzzerInjectionPoint(22);
function f30(a31, a32, a33, a34) {
FuzzerInjectionPoint(23);
    const v46 = {

        g: Set,

        ...Set,

        a: Set,

        toString(a36, a37, a38, a39) {
FuzzerInjectionPoint(28);
            a32.valueOf = a34;
FuzzerInjectionPoint(29);
            function f42(a43) {
FuzzerInjectionPoint(30);
                const v44 = {

                    g: a43,

                    ["d"]: "length",

                    6: a43,

                    65537: a43,

                    h: a43,

                };
FuzzerInjectionPoint(37);
            }
FuzzerInjectionPoint(38);
            f42();
FuzzerInjectionPoint(39);
        },

        h: a31,

    };
FuzzerInjectionPoint(42);
}
FuzzerInjectionPoint(43);
const v48 = [4,129,4294967295,127,536870888,65537,-34973,-2147483648,-58606,-2147483647];
FuzzerInjectionPoint(44);
const v49 = [-16787,-1098236850];
FuzzerInjectionPoint(45);
function F50(a52, a53) {
FuzzerInjectionPoint(46);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(47);
    function f54(a55) {
FuzzerInjectionPoint(48);
        for (let i58 = 0, i59 = 10; i59; i58++) {
FuzzerInjectionPoint(49);
            i59--;
FuzzerInjectionPoint(50);
        }
FuzzerInjectionPoint(51);
    }
FuzzerInjectionPoint(52);
    %OptimizeFunctionOnNextCall(f54);
FuzzerInjectionPoint(53);
    f54(f54);
FuzzerInjectionPoint(54);
}
FuzzerInjectionPoint(55);
const v67 = new F50(v48, v48);
FuzzerInjectionPoint(56);
[v67,v49,1e-15];
FuzzerInjectionPoint(57);
[-207.33561035990272];
FuzzerInjectionPoint(58);
const v73 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

    0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x05,

    0x01, 0x60, 0x01, 0x7C, 0x00, 0x03, 0x01, 0x00, 0x04, 0x01,

    0x00, 0x05, 0x01, 0x00, 0x0D, 0x03, 0x01, 0x00, 0x00, 0x06,

    0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A, 0x01,

    0x00,

])));
FuzzerInjectionPoint(65);
gc();
FuzzerInjectionPoint(66);
let v76 = 4096;
FuzzerInjectionPoint(67);
v21[512];
FuzzerInjectionPoint(68);
({"f":v16,"length":v76,} = Uint8ClampedArray);
FuzzerInjectionPoint(69);
const v78 = %WasmArray();
FuzzerInjectionPoint(70);
[2,13,4,-6431,16,-1053085365,64,9007199254740991];