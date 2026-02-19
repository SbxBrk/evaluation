
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    function f3() {
FuzzerInjectionPoint(3);
        return a1;
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    function f4(a5, a6) {
FuzzerInjectionPoint(6);
        return f0;
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    function f10() {
FuzzerInjectionPoint(9);
        return f0;
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    function f11(a12, a13, a14) {
FuzzerInjectionPoint(12);
        a13--;
FuzzerInjectionPoint(13);
        new Float32Array(1202, a12);
FuzzerInjectionPoint(14);
        const v17 = a13 ?? a13;
FuzzerInjectionPoint(15);
        v17.toString = f4;
FuzzerInjectionPoint(16);
        function f18(a19, a20, a21) {
FuzzerInjectionPoint(17);
            return a12;
FuzzerInjectionPoint(18);
        }
FuzzerInjectionPoint(19);
        const v22 = a13 ?? a13;
FuzzerInjectionPoint(20);
        let v23;
FuzzerInjectionPoint(21);
        try {
FuzzerInjectionPoint(22);
        const t0 = 1202;
FuzzerInjectionPoint(23);
        v23 = t0();
FuzzerInjectionPoint(24);
        } catch (e) {}
FuzzerInjectionPoint(25);
        const v24 = v22 ?? v17;
FuzzerInjectionPoint(26);
        v24.from = v23;
FuzzerInjectionPoint(27);
        const v25 = a13 ?? a13;
FuzzerInjectionPoint(28);
        const t27 = "test";
FuzzerInjectionPoint(29);
        t27[1073741824] = v25;
FuzzerInjectionPoint(30);
        let v26;
FuzzerInjectionPoint(31);
        try { v26 = v25(v23, v23, f0, v22); } catch (e) {}
FuzzerInjectionPoint(32);
        const v27 = a13 ?? a13;
FuzzerInjectionPoint(33);
        v27.c = v22;
FuzzerInjectionPoint(34);
        let v28;
FuzzerInjectionPoint(35);
        try { v28 = v27.from(a13, f11, f0, a12, f0); } catch (e) {}
FuzzerInjectionPoint(36);
        const v29 = new Float32Array(v28, 0, a13);
FuzzerInjectionPoint(37);
        const v30 = v29.constructor;
FuzzerInjectionPoint(38);
        v30.length = v30;
FuzzerInjectionPoint(39);
        new v30(v17, v26);
FuzzerInjectionPoint(40);
        v29.includes();
FuzzerInjectionPoint(41);
        const v33 = v27 ?? v27;
FuzzerInjectionPoint(42);
        const v35 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

            0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x16,

            0x04, 0x60, 0x00, 0x01, 0x70, 0x60, 0x03, 0x6F, 0x6F, 0x6F,

            0x01, 0x6F, 0x60, 0x00, 0x01, 0x6F, 0x60, 0x02, 0x6F, 0x6F,

            0x01, 0x70, 0x02, 0x72, 0x05, 0x07, 0x69, 0x6D, 0x70, 0x6F,

            0x72, 0x74, 0x73, 0x0C, 0x69, 0x6D, 0x70, 0x6F, 0x72, 0x74,

            0x5F, 0x30, 0x5F, 0x76, 0x31, 0x30, 0x00, 0x00, 0x07, 0x69,

            0x6D, 0x70, 0x6F, 0x72, 0x74, 0x73, 0x0C, 0x69, 0x6D, 0x70,

            0x6F, 0x72, 0x74, 0x5F, 0x31, 0x5F, 0x76, 0x31, 0x38, 0x00,

            0x01, 0x07, 0x69, 0x6D, 0x70, 0x6F, 0x72, 0x74, 0x73, 0x0B,

            0x69, 0x6D, 0x70, 0x6F, 0x72, 0x74, 0x5F, 0x32, 0x5F, 0x76,

            0x33, 0x00, 0x02, 0x07, 0x69, 0x6D, 0x70, 0x6F, 0x72, 0x74,

            0x73, 0x0B, 0x69, 0x6D, 0x70, 0x6F, 0x72, 0x74, 0x5F, 0x33,

            0x5F, 0x76, 0x34, 0x00, 0x03, 0x07, 0x69, 0x6D, 0x70, 0x6F,

            0x72, 0x74, 0x73, 0x0C, 0x69, 0x6D, 0x70, 0x6F, 0x72, 0x74,

            0x5F, 0x34, 0x5F, 0x76, 0x31, 0x31, 0x00, 0x01, 0x03, 0x01,

            0x00, 0x04, 0x04, 0x01, 0x70, 0x00, 0x0A, 0x05, 0x01, 0x00,

            0x06, 0x01, 0x00, 0x07, 0x07, 0x01, 0x03, 0x77, 0x74, 0x30,

            0x01, 0x00, 0x09, 0x0D, 0x01, 0x02, 0x00, 0x41, 0x00, 0x0B,

            0x00, 0x05, 0x00, 0x01, 0x02, 0x03, 0x04, 0x0A, 0x01, 0x00,

        ])),

        { imports: {

            import_0_v10: f10,

            import_1_v18: f18,

            import_2_v3: f3,

            import_3_v4: f4,

            import_4_v11: f11,

        } });
FuzzerInjectionPoint(70);
        v35.exports;
FuzzerInjectionPoint(71);
        const v38 = ([-4.0,1000000000.0,370.4165869704243,-7.276126710574733,4.0,0.1597316824168873]).toLocaleString();
FuzzerInjectionPoint(72);
        function f39(a40, a41, a42) {
FuzzerInjectionPoint(73);
            return f11;
FuzzerInjectionPoint(74);
        }
FuzzerInjectionPoint(75);
        %OptimizeFunctionOnNextCall(f39);
FuzzerInjectionPoint(76);
        v38.charAt(v24);
FuzzerInjectionPoint(77);
        v25 ^ v25;
FuzzerInjectionPoint(78);
        try { v27(0, 0, v22); } catch (e) {}
FuzzerInjectionPoint(79);
        f10(v33, v17);
FuzzerInjectionPoint(80);
        return "test";
FuzzerInjectionPoint(81);
    }
FuzzerInjectionPoint(82);
    f11();
FuzzerInjectionPoint(83);
    %OptimizeFunctionOnNextCall(f11);
FuzzerInjectionPoint(84);
    return f0;
FuzzerInjectionPoint(85);
}
FuzzerInjectionPoint(86);
f0(f0());
FuzzerInjectionPoint(87);
f0();