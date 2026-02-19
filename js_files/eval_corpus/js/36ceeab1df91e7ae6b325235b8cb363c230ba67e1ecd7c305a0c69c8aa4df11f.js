
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2) {
FuzzerInjectionPoint(2);
    function f4() {
FuzzerInjectionPoint(3);
        return f1;
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    function f5(a6, a7) {
FuzzerInjectionPoint(6);
        return f1;
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    function f11() {
FuzzerInjectionPoint(9);
        return 0;
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    function f12(a13, a14, a15) {
FuzzerInjectionPoint(12);
        a14--;
FuzzerInjectionPoint(13);
        const v17 = new Float32Array(a2);
FuzzerInjectionPoint(14);
        const v18 = a14 ?? a14;
FuzzerInjectionPoint(15);
        function f19(a20, a21, a22) {
FuzzerInjectionPoint(16);
            return a21;
FuzzerInjectionPoint(17);
        }
FuzzerInjectionPoint(18);
        const v23 = a14 ?? a14;
FuzzerInjectionPoint(19);
        let v24;
FuzzerInjectionPoint(20);
        try {
FuzzerInjectionPoint(21);
        const t0 = 1202;
FuzzerInjectionPoint(22);
        v24 = t0();
FuzzerInjectionPoint(23);
        } catch (e) {}
FuzzerInjectionPoint(24);
        const v25 = v23 ?? v18;
FuzzerInjectionPoint(25);
        v25.from = v24;
FuzzerInjectionPoint(26);
        const v26 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(27);
        for (let v27 = 0; v27 < 5; v27++) {
FuzzerInjectionPoint(28);
            const v29 = ("undefined").fontcolor(v18, "undefined", f4);
FuzzerInjectionPoint(29);
            const v30 = v29.fixed(Uint32Array, v18, v29);
FuzzerInjectionPoint(30);
            const t28 = "undefined";
FuzzerInjectionPoint(31);
            delete t28[v29];
FuzzerInjectionPoint(32);
            Object.defineProperty(v26, 0, { enumerable: true, value: v30 });
FuzzerInjectionPoint(33);
        }
FuzzerInjectionPoint(34);
        const v32 = a14 ?? a14;
FuzzerInjectionPoint(35);
        const t34 = "test";
FuzzerInjectionPoint(36);
        t34[1073741824] = v32;
FuzzerInjectionPoint(37);
        let v33;
FuzzerInjectionPoint(38);
        try { v33 = v32(f19, f1, f11, Uint32Array); } catch (e) {}
FuzzerInjectionPoint(39);
        const v34 = a14 ?? a14;
FuzzerInjectionPoint(40);
        v34.c = v23;
FuzzerInjectionPoint(41);
        try { v34.from(); } catch (e) {}
FuzzerInjectionPoint(42);
        const v36 = new Float32Array();
FuzzerInjectionPoint(43);
        const v37 = v36.constructor;
FuzzerInjectionPoint(44);
        v37.length = v37;
FuzzerInjectionPoint(45);
        new v37(v18);
FuzzerInjectionPoint(46);
        let v40;
FuzzerInjectionPoint(47);
        try { v40 = v17["max"](); } catch (e) {}
FuzzerInjectionPoint(48);
        Uint32Array.toString = v40;
FuzzerInjectionPoint(49);
        Date.UTC();
FuzzerInjectionPoint(50);
        class C45 extends Date("test").constructor {

        }
FuzzerInjectionPoint(52);
        C45.prototype;
FuzzerInjectionPoint(53);
        v36.includes();
FuzzerInjectionPoint(54);
        const v49 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

            0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x16,

            0x04, 0x60, 0x00, 0x01, 0x7F, 0x60, 0x03, 0x6F, 0x6F, 0x6F,

            0x01, 0x6F, 0x60, 0x00, 0x01, 0x70, 0x60, 0x02, 0x6F, 0x6F,

            0x01, 0x70, 0x02, 0x72, 0x05, 0x07, 0x69, 0x6D, 0x70, 0x6F,

            0x72, 0x74, 0x73, 0x0C, 0x69, 0x6D, 0x70, 0x6F, 0x72, 0x74,

            0x5F, 0x30, 0x5F, 0x76, 0x31, 0x31, 0x00, 0x00, 0x07, 0x69,

            0x6D, 0x70, 0x6F, 0x72, 0x74, 0x73, 0x0C, 0x69, 0x6D, 0x70,

            0x6F, 0x72, 0x74, 0x5F, 0x31, 0x5F, 0x76, 0x31, 0x39, 0x00,

            0x01, 0x07, 0x69, 0x6D, 0x70, 0x6F, 0x72, 0x74, 0x73, 0x0B,

            0x69, 0x6D, 0x70, 0x6F, 0x72, 0x74, 0x5F, 0x32, 0x5F, 0x76,

            0x34, 0x00, 0x02, 0x07, 0x69, 0x6D, 0x70, 0x6F, 0x72, 0x74,

            0x73, 0x0B, 0x69, 0x6D, 0x70, 0x6F, 0x72, 0x74, 0x5F, 0x33,

            0x5F, 0x76, 0x35, 0x00, 0x03, 0x07, 0x69, 0x6D, 0x70, 0x6F,

            0x72, 0x74, 0x73, 0x0C, 0x69, 0x6D, 0x70, 0x6F, 0x72, 0x74,

            0x5F, 0x34, 0x5F, 0x76, 0x31, 0x32, 0x00, 0x01, 0x03, 0x01,

            0x00, 0x04, 0x04, 0x01, 0x70, 0x00, 0x0A, 0x05, 0x01, 0x00,

            0x06, 0x01, 0x00, 0x07, 0x07, 0x01, 0x03, 0x77, 0x74, 0x30,

            0x01, 0x00, 0x09, 0x0D, 0x01, 0x02, 0x00, 0x41, 0x00, 0x0B,

            0x00, 0x05, 0x00, 0x01, 0x02, 0x03, 0x04, 0x0A, 0x01, 0x00,

        ])),

        { imports: {

            import_0_v11: f11,

            import_1_v19: f19,

            import_2_v4: f4,

            import_3_v5: f5,

            import_4_v12: f12,

        } });
FuzzerInjectionPoint(82);
        v49.exports;
FuzzerInjectionPoint(83);
        const v52 = ([-4.0,1000000000.0,370.4165869704243,-7.276126710574733,4.0,0.1597316824168873]).toLocaleString();
FuzzerInjectionPoint(84);
        function f53(a54, a55, a56) {
FuzzerInjectionPoint(85);
            return v33;
FuzzerInjectionPoint(86);
        }
FuzzerInjectionPoint(87);
        %OptimizeFunctionOnNextCall(f53);
FuzzerInjectionPoint(88);
        v52.charAt(v25);
FuzzerInjectionPoint(89);
        v32 ^ v32;
FuzzerInjectionPoint(90);
        let v59;
FuzzerInjectionPoint(91);
        try { v59 = v34(0, 0, v23); } catch (e) {}
FuzzerInjectionPoint(92);
        return v59;
FuzzerInjectionPoint(93);
    }
FuzzerInjectionPoint(94);
    f12();
FuzzerInjectionPoint(95);
    %OptimizeFunctionOnNextCall(f12);
FuzzerInjectionPoint(96);
    return f1;
FuzzerInjectionPoint(97);
}
FuzzerInjectionPoint(98);
f1(Uint32Array);
FuzzerInjectionPoint(99);
f1(f1(f1));