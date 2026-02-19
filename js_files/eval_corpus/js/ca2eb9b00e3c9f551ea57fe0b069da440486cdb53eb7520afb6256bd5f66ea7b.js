
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3, a4) {
FuzzerInjectionPoint(2);
    return a2;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f5() {
FuzzerInjectionPoint(5);
    return f0;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
function f6(a7, a8) {
FuzzerInjectionPoint(8);
    return f0;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
function f12() {
FuzzerInjectionPoint(11);
    return f12;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
function f13(a14, a15, a16) {
FuzzerInjectionPoint(14);
    const v17 = a15 >>> a15;
FuzzerInjectionPoint(15);
    const v18 = a15 ^ a15;
FuzzerInjectionPoint(16);
    const v19 = a15 ?? a15;
FuzzerInjectionPoint(17);
    const v20 = v19 >= v19;
FuzzerInjectionPoint(18);
    function f21(a22, a23, a24) {
FuzzerInjectionPoint(19);
        return a24;
FuzzerInjectionPoint(20);
    }
FuzzerInjectionPoint(21);
    a15 ^ a15;
FuzzerInjectionPoint(22);
    ~a15;
FuzzerInjectionPoint(23);
    try { a15(v18, v17, "test"); } catch (e) {}
FuzzerInjectionPoint(24);
    const v28 = a15 ?? a15;
FuzzerInjectionPoint(25);
    -v28;
FuzzerInjectionPoint(26);
    const v30 = a15 ?? a15;
FuzzerInjectionPoint(27);
    const t26 = "test";
FuzzerInjectionPoint(28);
    t26[1073741824] = v30;
FuzzerInjectionPoint(29);
    try { v30(v20, f21); } catch (e) {}
FuzzerInjectionPoint(30);
    const v32 = a15 ?? a15;
FuzzerInjectionPoint(31);
    v32 >>> v32;
FuzzerInjectionPoint(32);
    const v34 = v32 >> v32;
FuzzerInjectionPoint(33);
    let v35;
FuzzerInjectionPoint(34);
    try { v35 = v32.from(0, v30); } catch (e) {}
FuzzerInjectionPoint(35);
    const v36 = new Float32Array(v35, v34, v35);
FuzzerInjectionPoint(36);
    const t35 = f0.constructor;
FuzzerInjectionPoint(37);
    const v38 = t35();
FuzzerInjectionPoint(38);
    v38.length = v38;
FuzzerInjectionPoint(39);
    v36.includes(v18);
FuzzerInjectionPoint(40);
    const v40 = v32 ?? v32;
FuzzerInjectionPoint(41);
    v40 - v40;
FuzzerInjectionPoint(42);
    v32 + v32;
FuzzerInjectionPoint(43);
    const v44 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

        0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x12,

        0x03, 0x60, 0x00, 0x01, 0x70, 0x60, 0x03, 0x6F, 0x6F, 0x6F,

        0x01, 0x6F, 0x60, 0x02, 0x6F, 0x6F, 0x01, 0x70, 0x02, 0x72,

        0x05, 0x07, 0x69, 0x6D, 0x70, 0x6F, 0x72, 0x74, 0x73, 0x0C,

        0x69, 0x6D, 0x70, 0x6F, 0x72, 0x74, 0x5F, 0x30, 0x5F, 0x76,

        0x31, 0x32, 0x00, 0x00, 0x07, 0x69, 0x6D, 0x70, 0x6F, 0x72,

        0x74, 0x73, 0x0C, 0x69, 0x6D, 0x70, 0x6F, 0x72, 0x74, 0x5F,

        0x31, 0x5F, 0x76, 0x32, 0x31, 0x00, 0x01, 0x07, 0x69, 0x6D,

        0x70, 0x6F, 0x72, 0x74, 0x73, 0x0B, 0x69, 0x6D, 0x70, 0x6F,

        0x72, 0x74, 0x5F, 0x32, 0x5F, 0x76, 0x35, 0x00, 0x00, 0x07,

        0x69, 0x6D, 0x70, 0x6F, 0x72, 0x74, 0x73, 0x0B, 0x69, 0x6D,

        0x70, 0x6F, 0x72, 0x74, 0x5F, 0x33, 0x5F, 0x76, 0x36, 0x00,

        0x02, 0x07, 0x69, 0x6D, 0x70, 0x6F, 0x72, 0x74, 0x73, 0x0C,

        0x69, 0x6D, 0x70, 0x6F, 0x72, 0x74, 0x5F, 0x34, 0x5F, 0x76,

        0x31, 0x33, 0x00, 0x01, 0x03, 0x01, 0x00, 0x04, 0x04, 0x01,

        0x70, 0x00, 0x0A, 0x05, 0x01, 0x00, 0x06, 0x01, 0x00, 0x07,

        0x07, 0x01, 0x03, 0x77, 0x74, 0x30, 0x01, 0x00, 0x09, 0x0D,

        0x01, 0x02, 0x00, 0x41, 0x00, 0x0B, 0x00, 0x05, 0x00, 0x01,

        0x02, 0x03, 0x04, 0x0A, 0x01, 0x00,

    ])),

    { imports: {

        import_0_v12: f12,

        import_1_v21: f21,

        import_2_v5: f5,

        import_3_v6: f6,

        import_4_v13: f13,

    } });
FuzzerInjectionPoint(71);
    ([-4.0,1000000000.0,370.4165869704243,-7.276126710574733,4.0,0.1597316824168873]).toLocaleString().charAt(v28);
FuzzerInjectionPoint(72);
    const v48 = v32 === v32;
FuzzerInjectionPoint(73);
    const v49 = f12(v40, v19);
FuzzerInjectionPoint(74);
    let v50;
FuzzerInjectionPoint(75);
    try { v50 = v49.findLast(v48); } catch (e) {}
FuzzerInjectionPoint(76);
    return v50;
FuzzerInjectionPoint(77);
}
FuzzerInjectionPoint(78);
f13();
FuzzerInjectionPoint(79);
f13(f12, f12);
FuzzerInjectionPoint(80);
%OptimizeFunctionOnNextCall(f13);
FuzzerInjectionPoint(81);
f13(0, f0, f5);