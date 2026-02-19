
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [1,-13,2147483648];
FuzzerInjectionPoint(2);
let v2 = 19846;
FuzzerInjectionPoint(3);
v2--;
FuzzerInjectionPoint(4);
const v4 = {};
FuzzerInjectionPoint(5);
function f6(a7) {
FuzzerInjectionPoint(6);
    return a7;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
function f8(a9, a10, a11, a12) {
FuzzerInjectionPoint(9);
    return a12;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
function f13() {
FuzzerInjectionPoint(12);
    const v15 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

        0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x0E,

        0x02, 0x60, 0x04, 0x6F, 0x6F, 0x6F, 0x6F, 0x01, 0x6F, 0x60,

        0x01, 0x6F, 0x01, 0x6F, 0x02, 0x2D, 0x02, 0x07, 0x69, 0x6D,

        0x70, 0x6F, 0x72, 0x74, 0x73, 0x0B, 0x69, 0x6D, 0x70, 0x6F,

        0x72, 0x74, 0x5F, 0x30, 0x5F, 0x76, 0x38, 0x00, 0x00, 0x07,

        0x69, 0x6D, 0x70, 0x6F, 0x72, 0x74, 0x73, 0x0B, 0x69, 0x6D,

        0x70, 0x6F, 0x72, 0x74, 0x5F, 0x31, 0x5F, 0x76, 0x36, 0x00,

        0x01, 0x03, 0x01, 0x00, 0x04, 0x04, 0x01, 0x70, 0x00, 0x0A,

        0x05, 0x01, 0x00, 0x06, 0x01, 0x00, 0x07, 0x07, 0x01, 0x03,

        0x77, 0x74, 0x30, 0x01, 0x00, 0x09, 0x0D, 0x01, 0x02, 0x00,

        0x41, 0x00, 0x0B, 0x00, 0x05, 0x00, 0x01, 0x01, 0x00, 0x01,

        0x0A, 0x01, 0x00,

    ])),

    { imports: {

        import_0_v8: f8,

        import_1_v6: f6,

    } });
FuzzerInjectionPoint(30);
    const v16 = v15?.constructor;
FuzzerInjectionPoint(31);
    v16.e = v16;
FuzzerInjectionPoint(32);
    let v17;
FuzzerInjectionPoint(33);
    try { v17 = new v16(); } catch (e) {}
FuzzerInjectionPoint(34);
    v17 ?? v17;
FuzzerInjectionPoint(35);
    v15.exports.wt0;
FuzzerInjectionPoint(36);
    const v21 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(37);
    const v23 = [-150175.65700318338,41357.99614778522,-7.925147192383583e+307,-1e-15,-310.002061066736,-1.0753367136516623,1.0];
FuzzerInjectionPoint(38);
    const v25 = v23.copyWithin(v2, 4294967296)?.forEach;
FuzzerInjectionPoint(39);
    try { new v25(v4); } catch (e) {}
FuzzerInjectionPoint(40);
    const v27 = v23.fill;
FuzzerInjectionPoint(41);
    v27.length = v27;
FuzzerInjectionPoint(42);
    v27.apply(-2.220446049250313e-16).valueOf();
FuzzerInjectionPoint(43);
    v27.call(4294967296).toExponential(v15);
FuzzerInjectionPoint(44);
    const v32 = [926713934,-9,3,27345,-2147483649,-8695,-24071];
FuzzerInjectionPoint(45);
    const v33 = [-65535];
FuzzerInjectionPoint(46);
    v33.toSorted(f6).slice(v1, WeakMap);
FuzzerInjectionPoint(47);
    const v36 = [1000,-65537,16729,-1073741824,1,-13];
FuzzerInjectionPoint(48);
    function f37(a38) {
FuzzerInjectionPoint(49);
        a38 ?? a38;
FuzzerInjectionPoint(50);
        Array(122)?.entries;
FuzzerInjectionPoint(51);
        const v45 = ([-596992.2717851705,1.3656356845740762e+308])?.forEach;
FuzzerInjectionPoint(52);
        try { v45(v15); } catch (e) {}
FuzzerInjectionPoint(53);
        const v47 = { ...v36, d: v32, g: v33 };
FuzzerInjectionPoint(54);
        return Array;
FuzzerInjectionPoint(55);
    }
FuzzerInjectionPoint(56);
    f37.d = f37;
FuzzerInjectionPoint(57);
    const v48 = f37();
FuzzerInjectionPoint(58);
    f37(v33);
FuzzerInjectionPoint(59);
    const v50 = f37();
FuzzerInjectionPoint(60);
    function F51(a53, a54, a55, a56) {
FuzzerInjectionPoint(61);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(62);
        this.g = F51;
FuzzerInjectionPoint(63);
        this.g = v48;
FuzzerInjectionPoint(64);
    }
FuzzerInjectionPoint(65);
    F51.length = F51;
FuzzerInjectionPoint(66);
    const v57 = new F51(v50, v36, v32);
FuzzerInjectionPoint(67);
    v57.g;
FuzzerInjectionPoint(68);
    v57.b = v57;
FuzzerInjectionPoint(69);
    [[v33,v48],v57,f37,v50,F51];
FuzzerInjectionPoint(70);
    for (let v61 = 0; v61 < 5; v61++) {
FuzzerInjectionPoint(71);
        const v62 = v61 >>> v61;
FuzzerInjectionPoint(72);
        v62 != v62;
FuzzerInjectionPoint(73);
        v21[v61];
FuzzerInjectionPoint(74);
    }
FuzzerInjectionPoint(75);
    return v2;
FuzzerInjectionPoint(76);
}
FuzzerInjectionPoint(77);
f13();
FuzzerInjectionPoint(78);
f13();
FuzzerInjectionPoint(79);
%OptimizeMaglevOnNextCall(f13);
FuzzerInjectionPoint(80);
f13();