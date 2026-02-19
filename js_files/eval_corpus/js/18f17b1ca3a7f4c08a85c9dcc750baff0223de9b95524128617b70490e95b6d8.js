
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
[1000,-256,9,-9223372036854775808];
FuzzerInjectionPoint(2);
[-53933,4294967296];
FuzzerInjectionPoint(3);
[65536];
FuzzerInjectionPoint(4);
const v6 = [1,-13,2147483648];
FuzzerInjectionPoint(5);
function f10(a11) {
FuzzerInjectionPoint(6);
    return a11;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
const v12 = f10?.constructor;
FuzzerInjectionPoint(9);
try { new v12(); } catch (e) {}
FuzzerInjectionPoint(10);
function f14(a15, a16, a17, a18) {
FuzzerInjectionPoint(11);
    return v12;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
try { f14.call(v6, -9n); } catch (e) {}
FuzzerInjectionPoint(14);
function f20() {
FuzzerInjectionPoint(15);
    const v22 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

        0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x0E,

        0x02, 0x60, 0x04, 0x6F, 0x6F, 0x6F, 0x6F, 0x01, 0x6F, 0x60,

        0x01, 0x6F, 0x01, 0x6F, 0x02, 0x2F, 0x02, 0x07, 0x69, 0x6D,

        0x70, 0x6F, 0x72, 0x74, 0x73, 0x0C, 0x69, 0x6D, 0x70, 0x6F,

        0x72, 0x74, 0x5F, 0x30, 0x5F, 0x76, 0x31, 0x34, 0x00, 0x00,

        0x07, 0x69, 0x6D, 0x70, 0x6F, 0x72, 0x74, 0x73, 0x0C, 0x69,

        0x6D, 0x70, 0x6F, 0x72, 0x74, 0x5F, 0x31, 0x5F, 0x76, 0x31,

        0x30, 0x00, 0x01, 0x03, 0x01, 0x00, 0x04, 0x04, 0x01, 0x70,

        0x00, 0x0A, 0x05, 0x01, 0x00, 0x06, 0x01, 0x00, 0x07, 0x07,

        0x01, 0x03, 0x77, 0x74, 0x30, 0x01, 0x00, 0x09, 0x0D, 0x01,

        0x02, 0x00, 0x41, 0x00, 0x0B, 0x00, 0x05, 0x00, 0x01, 0x01,

        0x00, 0x01, 0x0A, 0x01, 0x00,

    ])),

    { imports: {

        import_0_v14: f14,

        import_1_v10: f10,

    } });
FuzzerInjectionPoint(33);
    const v23 = v22.exports;
FuzzerInjectionPoint(34);
    const v26 = ([-150175.65700318338,41357.99614778522,-7.925147192383583e+307,-1e-15,-310.002061066736,-1.0753367136516623,1.0]).fill;
FuzzerInjectionPoint(35);
    v26.name = v26;
FuzzerInjectionPoint(36);
    const v27 = v26.call(4294967296);
FuzzerInjectionPoint(37);
    try { v27.toString(v23); } catch (e) {}
FuzzerInjectionPoint(38);
    const v29 = [926713934,-9,3,27345,-2147483649,-8695,-24071];
FuzzerInjectionPoint(39);
    const v30 = [-65535];
FuzzerInjectionPoint(40);
    try { v30.copyWithin(); } catch (e) {}
FuzzerInjectionPoint(41);
    const v32 = [1000,-65537,16729,-1073741824,1,-13];
FuzzerInjectionPoint(42);
    function f33(a34) {
FuzzerInjectionPoint(43);
        a34 ?? a34;
FuzzerInjectionPoint(44);
        const v36 = {

            ...v32,

            d: v29,

            h: v29,

            g: v30,

            c: v32,

        };
FuzzerInjectionPoint(51);
        return v36;
FuzzerInjectionPoint(52);
    }
FuzzerInjectionPoint(53);
    const v37 = f33();
FuzzerInjectionPoint(54);
    f33(v30);
FuzzerInjectionPoint(55);
    function F39(a41, a42, a43, a44) {
FuzzerInjectionPoint(56);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(57);
        this.g = v37;
FuzzerInjectionPoint(58);
    }
FuzzerInjectionPoint(59);
    [[],F39,f33];
FuzzerInjectionPoint(60);
    for (let v47 = 0; v47 < 5; v47++) {
FuzzerInjectionPoint(61);
        v47 >>> v47;
FuzzerInjectionPoint(62);
    }
FuzzerInjectionPoint(63);
}
FuzzerInjectionPoint(64);
f20();
FuzzerInjectionPoint(65);
f20();
FuzzerInjectionPoint(66);
%OptimizeMaglevOnNextCall(f20);
FuzzerInjectionPoint(67);
f20();