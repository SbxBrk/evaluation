
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
[268435456,2080987258,-2147483647,-65535,-15,-2,694428412,-1712967679,-608];
FuzzerInjectionPoint(2);
[1,-13,2147483648];
FuzzerInjectionPoint(3);
[10000,536870888,-3333,2,-31593882,228008791,-9223372036854775807,-9,1024];
FuzzerInjectionPoint(4);
function f7(a8) {
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
function f9(a10, a11, a12, a13) {
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
function f14() {
FuzzerInjectionPoint(9);
    const v16 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

        0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x0E,

        0x02, 0x60, 0x04, 0x6F, 0x6F, 0x6F, 0x6F, 0x01, 0x6F, 0x60,

        0x01, 0x6F, 0x01, 0x6F, 0x02, 0x2D, 0x02, 0x07, 0x69, 0x6D,

        0x70, 0x6F, 0x72, 0x74, 0x73, 0x0B, 0x69, 0x6D, 0x70, 0x6F,

        0x72, 0x74, 0x5F, 0x30, 0x5F, 0x76, 0x39, 0x00, 0x00, 0x07,

        0x69, 0x6D, 0x70, 0x6F, 0x72, 0x74, 0x73, 0x0B, 0x69, 0x6D,

        0x70, 0x6F, 0x72, 0x74, 0x5F, 0x31, 0x5F, 0x76, 0x37, 0x00,

        0x01, 0x03, 0x01, 0x00, 0x04, 0x04, 0x01, 0x70, 0x00, 0x0A,

        0x05, 0x01, 0x00, 0x06, 0x01, 0x00, 0x07, 0x07, 0x01, 0x03,

        0x77, 0x74, 0x30, 0x01, 0x00, 0x09, 0x0D, 0x01, 0x02, 0x00,

        0x41, 0x00, 0x0B, 0x00, 0x05, 0x00, 0x01, 0x01, 0x00, 0x01,

        0x0A, 0x01, 0x00,

    ])),

    { imports: {

        import_0_v9: f9,

        import_1_v7: f7,

    } });
FuzzerInjectionPoint(27);
    v16.exports;
FuzzerInjectionPoint(28);
    const v18 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(29);
    ([-150175.65700318338,41357.99614778522,-7.925147192383583e+307,-1e-15,-310.002061066736,-1.0753367136516623,1.0]).fill.call(4294967296);
FuzzerInjectionPoint(30);
    const v23 = [926713934,-9,3,27345,-2147483649,-8695,-24071];
FuzzerInjectionPoint(31);
    const v24 = [-65535];
FuzzerInjectionPoint(32);
    const v25 = [1000,-65537,16729,-1073741824,1,-13];
FuzzerInjectionPoint(33);
    function f26(a27) {
FuzzerInjectionPoint(34);
        const v28 = {

            ...v25,

            d: v23,

            h: v23,

            g: v24,

            c: v25,

        };
FuzzerInjectionPoint(41);
        return v28;
FuzzerInjectionPoint(42);
    }
FuzzerInjectionPoint(43);
    const v29 = f26();
FuzzerInjectionPoint(44);
    const v31 = f26(f26(v24));
FuzzerInjectionPoint(45);
    function F32(a34, a35, a36, a37) {
FuzzerInjectionPoint(46);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(47);
        this.g = v29;
FuzzerInjectionPoint(48);
    }
FuzzerInjectionPoint(49);
    const v38 = new F32(v31, v25, v23, v31);
FuzzerInjectionPoint(50);
    [[v24,v29],v38,f26,v31,F32];
FuzzerInjectionPoint(51);
    for (let v41 = 0; v41 < 5; v41++) {
FuzzerInjectionPoint(52);
        v41 >>> v41;
FuzzerInjectionPoint(53);
        const v43 = v18[v41];
FuzzerInjectionPoint(54);
        v43 - v43;
FuzzerInjectionPoint(55);
    }
FuzzerInjectionPoint(56);
}
FuzzerInjectionPoint(57);
f14();
FuzzerInjectionPoint(58);
f14();
FuzzerInjectionPoint(59);
%OptimizeMaglevOnNextCall(f14);
FuzzerInjectionPoint(60);
f14();