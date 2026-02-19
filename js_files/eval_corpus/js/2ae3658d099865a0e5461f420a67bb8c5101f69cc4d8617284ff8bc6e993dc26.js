
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    return f1;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f2(a3, a4) {
FuzzerInjectionPoint(5);
    return a4;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
function f8() {
FuzzerInjectionPoint(8);
    return f8;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
function f9(a10, a11, a12) {
FuzzerInjectionPoint(11);
    a11--;
FuzzerInjectionPoint(12);
    const v14 = a11 ?? a11;
FuzzerInjectionPoint(13);
    v14.toString = f2;
FuzzerInjectionPoint(14);
    function f15(a16, a17, a18) {
FuzzerInjectionPoint(15);
        return f15;
FuzzerInjectionPoint(16);
    }
FuzzerInjectionPoint(17);
    const v19 = a11 ?? a11;
FuzzerInjectionPoint(18);
    let v20;
FuzzerInjectionPoint(19);
    try {
FuzzerInjectionPoint(20);
    const t0 = 1202;
FuzzerInjectionPoint(21);
    v20 = t0();
FuzzerInjectionPoint(22);
    } catch (e) {}
FuzzerInjectionPoint(23);
    const v21 = v19 ?? v14;
FuzzerInjectionPoint(24);
    v21.from = v20;
FuzzerInjectionPoint(25);
    const v22 = a11 ?? a11;
FuzzerInjectionPoint(26);
    const t25 = "test";
FuzzerInjectionPoint(27);
    t25[1073741824] = v22;
FuzzerInjectionPoint(28);
    let v23;
FuzzerInjectionPoint(29);
    try { v23 = v22(); } catch (e) {}
FuzzerInjectionPoint(30);
    const v24 = a11 ?? a11;
FuzzerInjectionPoint(31);
    v24.c = v19;
FuzzerInjectionPoint(32);
    try { v24.from(); } catch (e) {}
FuzzerInjectionPoint(33);
    const v26 = new Float32Array();
FuzzerInjectionPoint(34);
    const v27 = v26.constructor;
FuzzerInjectionPoint(35);
    v27.length = v27;
FuzzerInjectionPoint(36);
    new v27(v14, v23, a10, v26);
FuzzerInjectionPoint(37);
    v26.includes("test", v20);
FuzzerInjectionPoint(38);
    const v30 = v24 ?? v24;
FuzzerInjectionPoint(39);
    const v32 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

        0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x19,

        0x04, 0x60, 0x00, 0x01, 0x70, 0x60, 0x03, 0x6F, 0x6F, 0x6F,

        0x01, 0x70, 0x60, 0x02, 0x6F, 0x6F, 0x01, 0x6F, 0x60, 0x03,

        0x6F, 0x6F, 0x6F, 0x01, 0x6F, 0x02, 0x70, 0x05, 0x07, 0x69,

        0x6D, 0x70, 0x6F, 0x72, 0x74, 0x73, 0x0B, 0x69, 0x6D, 0x70,

        0x6F, 0x72, 0x74, 0x5F, 0x30, 0x5F, 0x76, 0x38, 0x00, 0x00,

        0x07, 0x69, 0x6D, 0x70, 0x6F, 0x72, 0x74, 0x73, 0x0C, 0x69,

        0x6D, 0x70, 0x6F, 0x72, 0x74, 0x5F, 0x31, 0x5F, 0x76, 0x31,

        0x35, 0x00, 0x01, 0x07, 0x69, 0x6D, 0x70, 0x6F, 0x72, 0x74,

        0x73, 0x0B, 0x69, 0x6D, 0x70, 0x6F, 0x72, 0x74, 0x5F, 0x32,

        0x5F, 0x76, 0x31, 0x00, 0x00, 0x07, 0x69, 0x6D, 0x70, 0x6F,

        0x72, 0x74, 0x73, 0x0B, 0x69, 0x6D, 0x70, 0x6F, 0x72, 0x74,

        0x5F, 0x33, 0x5F, 0x76, 0x32, 0x00, 0x02, 0x07, 0x69, 0x6D,

        0x70, 0x6F, 0x72, 0x74, 0x73, 0x0B, 0x69, 0x6D, 0x70, 0x6F,

        0x72, 0x74, 0x5F, 0x34, 0x5F, 0x76, 0x39, 0x00, 0x03, 0x03,

        0x01, 0x00, 0x04, 0x04, 0x01, 0x70, 0x00, 0x0A, 0x05, 0x01,

        0x00, 0x06, 0x01, 0x00, 0x07, 0x07, 0x01, 0x03, 0x77, 0x74,

        0x30, 0x01, 0x00, 0x09, 0x0D, 0x01, 0x02, 0x00, 0x41, 0x00,

        0x0B, 0x00, 0x05, 0x00, 0x01, 0x02, 0x03, 0x04, 0x0A, 0x01,

        0x00,

    ])),

    { imports: {

        import_0_v8: f8,

        import_1_v15: f15,

        import_2_v1: f1,

        import_3_v2: f2,

        import_4_v9: f9,

    } });
FuzzerInjectionPoint(68);
    v32.exports.wt0;
FuzzerInjectionPoint(69);
    ([-4.0,1000000000.0,370.4165869704243,-7.276126710574733,4.0,0.1597316824168873]).toLocaleString().charAt(v21);
FuzzerInjectionPoint(70);
    v22 ^ v22;
FuzzerInjectionPoint(71);
    try { v24(0, 0, v19); } catch (e) {}
FuzzerInjectionPoint(72);
    f8(v30, v14);
FuzzerInjectionPoint(73);
    return 1202;
FuzzerInjectionPoint(74);
}
FuzzerInjectionPoint(75);
f9();
FuzzerInjectionPoint(76);
f9(f8, f8);
FuzzerInjectionPoint(77);
%OptimizeFunctionOnNextCall(f9);
FuzzerInjectionPoint(78);
f9();