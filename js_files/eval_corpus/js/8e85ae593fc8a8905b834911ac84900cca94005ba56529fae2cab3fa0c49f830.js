
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
new BigInt64Array(255);
FuzzerInjectionPoint(2);
2023 != 2023;
FuzzerInjectionPoint(3);
try { Float32Array.from(BigInt64Array); } catch (e) {}
FuzzerInjectionPoint(4);
const v7 = new Float32Array(2023);
FuzzerInjectionPoint(5);
64 - 64;
FuzzerInjectionPoint(6);
const v11 = new Float32Array(64);
FuzzerInjectionPoint(7);
try { v11.entries(); } catch (e) {}
FuzzerInjectionPoint(8);
[-2.485306324706565e+307,0.2784834471302733,-1000000.0,-2.220446049250313e-16,1.3808988095733248e+308,-1.7976931348623157e+308,1000000.0];
FuzzerInjectionPoint(9);
const v14 = [-1.7976931348623157e+308,-8.892899311376582e+307,-1.8950614085164084,3.0,-2.220446049250313e-16,-4.90954169194993,-1000000000000.0,-1000000.0,-264.33220174497603];
FuzzerInjectionPoint(10);
[0.9486257669100034,1e-15,-3.0,2.2250738585072014e-308,-1000000.0,0.0];
FuzzerInjectionPoint(11);
v14[5];
FuzzerInjectionPoint(12);
const v17 = [268435456,2080987258,-2147483647,-65535,-15,-2,694428412,-1712967679,-608];
FuzzerInjectionPoint(13);
[1,-13,2147483648];
FuzzerInjectionPoint(14);
const v19 = [10000,536870888,-3333,2,-31593882,228008791,-9223372036854775807,-9,1024];
FuzzerInjectionPoint(15);
try { v19.find(v14); } catch (e) {}
FuzzerInjectionPoint(16);
try { new WeakMap(); } catch (e) {}
FuzzerInjectionPoint(17);
function f26(a27) {
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
f26.length;
FuzzerInjectionPoint(20);
function f29(a30, a31, a32, a33) {
FuzzerInjectionPoint(21);
}
FuzzerInjectionPoint(22);
function f34() {
FuzzerInjectionPoint(23);
    const v36 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

        0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x0E,

        0x02, 0x60, 0x04, 0x6F, 0x6F, 0x6F, 0x6F, 0x01, 0x6F, 0x60,

        0x01, 0x6F, 0x01, 0x6F, 0x02, 0x2F, 0x02, 0x07, 0x69, 0x6D,

        0x70, 0x6F, 0x72, 0x74, 0x73, 0x0C, 0x69, 0x6D, 0x70, 0x6F,

        0x72, 0x74, 0x5F, 0x30, 0x5F, 0x76, 0x32, 0x39, 0x00, 0x00,

        0x07, 0x69, 0x6D, 0x70, 0x6F, 0x72, 0x74, 0x73, 0x0C, 0x69,

        0x6D, 0x70, 0x6F, 0x72, 0x74, 0x5F, 0x31, 0x5F, 0x76, 0x32,

        0x36, 0x00, 0x01, 0x03, 0x01, 0x00, 0x04, 0x04, 0x01, 0x70,

        0x00, 0x0A, 0x05, 0x01, 0x00, 0x06, 0x01, 0x00, 0x07, 0x07,

        0x01, 0x03, 0x77, 0x74, 0x30, 0x01, 0x00, 0x09, 0x0D, 0x01,

        0x02, 0x00, 0x41, 0x00, 0x0B, 0x00, 0x05, 0x00, 0x01, 0x01,

        0x00, 0x01, 0x0A, 0x01, 0x00,

    ])),

    { imports: {

        import_0_v29: f29,

        import_1_v26: f26,

    } });
FuzzerInjectionPoint(41);
    const v37 = v36.exports;
FuzzerInjectionPoint(42);
    const v38 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(43);
    const v42 = ([-150175.65700318338,41357.99614778522,-7.925147192383583e+307,-1e-15,-310.002061066736,-1.0753367136516623,1.0]).fill.call(4294967296);
FuzzerInjectionPoint(44);
    const v43 = v42?.__lookupSetter__;
FuzzerInjectionPoint(45);
    try { new v43(v42); } catch (e) {}
FuzzerInjectionPoint(46);
    const v45 = [926713934,-9,3,27345,-2147483649,-8695,-24071];
FuzzerInjectionPoint(47);
    try { v45.push(v7); } catch (e) {}
FuzzerInjectionPoint(48);
    const v47 = [-65535];
FuzzerInjectionPoint(49);
    v17.f = v47;
FuzzerInjectionPoint(50);
    function f48(a49) {
FuzzerInjectionPoint(51);
        const v50 = { d: v45, g: v47 };
FuzzerInjectionPoint(52);
    }
FuzzerInjectionPoint(53);
    f48(v37);
FuzzerInjectionPoint(54);
    function F52(a54, a55, a56, a57) {
FuzzerInjectionPoint(55);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(56);
    }
FuzzerInjectionPoint(57);
    for (let v58 = 0; v58 < 5; v58++) {
FuzzerInjectionPoint(58);
        v38[v58 >>> v58];
FuzzerInjectionPoint(59);
    }
FuzzerInjectionPoint(60);
}
FuzzerInjectionPoint(61);
f34();
FuzzerInjectionPoint(62);
f34();
FuzzerInjectionPoint(63);
%OptimizeMaglevOnNextCall(f34);
FuzzerInjectionPoint(64);
f34();