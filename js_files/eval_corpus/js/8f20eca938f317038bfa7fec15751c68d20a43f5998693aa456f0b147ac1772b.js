
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    function f3() {
FuzzerInjectionPoint(3);
        return a1;
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    function f4(a5, a6) {
FuzzerInjectionPoint(6);
        return a6;
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    function f10() {
FuzzerInjectionPoint(9);
        return "test";
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    function f11(a12, a13, a14) {
FuzzerInjectionPoint(12);
        const v15 = a13 ?? a13;
FuzzerInjectionPoint(13);
        function f16(a17, a18, a19) {
FuzzerInjectionPoint(14);
            return f16;
FuzzerInjectionPoint(15);
        }
FuzzerInjectionPoint(16);
        const v20 = a13 ?? a13;
FuzzerInjectionPoint(17);
        v20.a = v20;
FuzzerInjectionPoint(18);
        const v21 = v20 ?? v20;
FuzzerInjectionPoint(19);
        const v22 = a13 ?? a13;
FuzzerInjectionPoint(20);
        const t19 = "test";
FuzzerInjectionPoint(21);
        t19[1073741824] = v22;
FuzzerInjectionPoint(22);
        try { v22.blink(); } catch (e) {}
FuzzerInjectionPoint(23);
        const v24 = a13 ?? a13;
FuzzerInjectionPoint(24);
        try { v24.from(); } catch (e) {}
FuzzerInjectionPoint(25);
        const v26 = new Float32Array(v24, a1, v21);
FuzzerInjectionPoint(26);
        const t25 = v26.constructor;
FuzzerInjectionPoint(27);
        new t25();
FuzzerInjectionPoint(28);
        v26.includes(0);
FuzzerInjectionPoint(29);
        const v30 = v24 ?? v24;
FuzzerInjectionPoint(30);
        v24?.c;
FuzzerInjectionPoint(31);
        const v33 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

            0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x19,

            0x04, 0x60, 0x00, 0x01, 0x6F, 0x60, 0x03, 0x6F, 0x6F, 0x6F,

            0x01, 0x70, 0x60, 0x02, 0x6F, 0x6F, 0x01, 0x6F, 0x60, 0x03,

            0x6F, 0x6F, 0x6F, 0x01, 0x6F, 0x02, 0x72, 0x05, 0x07, 0x69,

            0x6D, 0x70, 0x6F, 0x72, 0x74, 0x73, 0x0C, 0x69, 0x6D, 0x70,

            0x6F, 0x72, 0x74, 0x5F, 0x30, 0x5F, 0x76, 0x31, 0x30, 0x00,

            0x00, 0x07, 0x69, 0x6D, 0x70, 0x6F, 0x72, 0x74, 0x73, 0x0C,

            0x69, 0x6D, 0x70, 0x6F, 0x72, 0x74, 0x5F, 0x31, 0x5F, 0x76,

            0x31, 0x36, 0x00, 0x01, 0x07, 0x69, 0x6D, 0x70, 0x6F, 0x72,

            0x74, 0x73, 0x0B, 0x69, 0x6D, 0x70, 0x6F, 0x72, 0x74, 0x5F,

            0x32, 0x5F, 0x76, 0x33, 0x00, 0x00, 0x07, 0x69, 0x6D, 0x70,

            0x6F, 0x72, 0x74, 0x73, 0x0B, 0x69, 0x6D, 0x70, 0x6F, 0x72,

            0x74, 0x5F, 0x33, 0x5F, 0x76, 0x34, 0x00, 0x02, 0x07, 0x69,

            0x6D, 0x70, 0x6F, 0x72, 0x74, 0x73, 0x0C, 0x69, 0x6D, 0x70,

            0x6F, 0x72, 0x74, 0x5F, 0x34, 0x5F, 0x76, 0x31, 0x31, 0x00,

            0x03, 0x03, 0x01, 0x00, 0x04, 0x04, 0x01, 0x70, 0x00, 0x0A,

            0x05, 0x01, 0x00, 0x06, 0x01, 0x00, 0x07, 0x07, 0x01, 0x03,

            0x77, 0x74, 0x30, 0x01, 0x00, 0x09, 0x0D, 0x01, 0x02, 0x00,

            0x41, 0x00, 0x0B, 0x00, 0x05, 0x00, 0x01, 0x02, 0x03, 0x04,

            0x0A, 0x01, 0x00,

        ])),

        { imports: {

            import_0_v10: f10,

            import_1_v16: f16,

            import_2_v3: f3,

            import_3_v4: f4,

            import_4_v11: f11,

        } });
FuzzerInjectionPoint(60);
        try { v33(); } catch (e) {}
FuzzerInjectionPoint(61);
        const v35 = v33.exports;
FuzzerInjectionPoint(62);
        v35.e = v35;
FuzzerInjectionPoint(63);
        ([-4.0,1000000000.0,370.4165869704243,-7.276126710574733,4.0,0.1597316824168873]).toLocaleString().charAt(v21);
FuzzerInjectionPoint(64);
        v22 ?? v22;
FuzzerInjectionPoint(65);
        v24(0, 0, v20);
FuzzerInjectionPoint(66);
        f10(v30, v15);
FuzzerInjectionPoint(67);
        return f0;
FuzzerInjectionPoint(68);
    }
FuzzerInjectionPoint(69);
    f11(f10, f10);
FuzzerInjectionPoint(70);
    %OptimizeFunctionOnNextCall(f11);
FuzzerInjectionPoint(71);
    return f0;
FuzzerInjectionPoint(72);
}
FuzzerInjectionPoint(73);
f0();
FuzzerInjectionPoint(74);
f0();
FuzzerInjectionPoint(75);
f0();