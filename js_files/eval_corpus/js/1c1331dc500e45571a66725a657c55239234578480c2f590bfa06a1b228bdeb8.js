
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = 9;

function f1(a2, a3) {

}

function f4(a5, a6, a7) {

    function f8() {

        const v11 = gc();

        const v12 = a5?.[a7];

        const v15 = 141 < 2275;

        class C16 {

        }

        const v17 = C16();

        const t10 = v15.constructor;

        const v19 = new t10();

        JSON.stringify(C16, v17, v19);

        delete v12?.[v11];

        const v87 = {

            maxByteLength: 1000,

            f: f1,

            set e(a24) {

            },

            toString(a26, a27, a28, a29) {

                try { this.toString(); } catch (e) {}

                function f31(a32, a33, a34, a35) {

                    const v36 = `

                        let v37 = -9223372036854775807;

                        --v37;

                    `;

                    eval();

                    const v41 = { ...this };

                    class C42 {

                    }

                    const v44 = new Int8Array(Int8Array);

                    class C45 {

                    }

                    function f47(a48, a49) {

                        function f50() {

                            return a48;

                        }

                        function f51(a52, a53) {

                            return a53;

                        }

                        function f56() {

                            return "test";

                        }

                        function f57(a58, a59, a60) {

                            const v61 = a59 ?? a59;

                            function f62(a63, a64, a65) {

                                a63 / a63;

                            }

                            let v67;

                            try { v67 = f62(-754.3081612821431, Float32Array, C45); } catch (e) {}

                            let v68;

                            try { v68 = v67(f51, C45, v44); } catch (e) {}

                            const v69 = a59 ?? a59;

                            v69.arguments;

                            v69.h = v69;

                            v69.a = v69;

                            Float32Array.d = Float32Array;

                            const v71 = a59 ?? a59;

                            const v72 = v71.caller;

                            const t38 = "test";

                            t38[1073741824] = v71;

                            try { v71.blink(f62, v68, v72); } catch (e) {}

                            const v74 = a59 ?? a59;

                            let v75;

                            try { v75 = v74.from(v61, Int8Array); } catch (e) {}

                            const v76 = new Float32Array(v75, a48, v71);

                            const v77 = v76.constructor;

                            v77.name = v77;

                            const v78 = new v77();

                            try { v78.reduceRight(f57); } catch (e) {}

                            v78.findLast(v71);

                            v76.includes();

                            const t50 = v74 ?? v74;

                            new t50();

                            v74?.c;

                            const v86 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

                                0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x12,

                                0x03, 0x60, 0x00, 0x01, 0x6F, 0x60, 0x03, 0x6F, 0x6F, 0x6F,

                                0x01, 0x6F, 0x60, 0x02, 0x6F, 0x6F, 0x01, 0x6F, 0x02, 0x74,

                                0x05, 0x07, 0x69, 0x6D, 0x70, 0x6F, 0x72, 0x74, 0x73, 0x0C,

                                0x69, 0x6D, 0x70, 0x6F, 0x72, 0x74, 0x5F, 0x30, 0x5F, 0x76,

                                0x35, 0x36, 0x00, 0x00, 0x07, 0x69, 0x6D, 0x70, 0x6F, 0x72,

                                0x74, 0x73, 0x0C, 0x69, 0x6D, 0x70, 0x6F, 0x72, 0x74, 0x5F,

                                0x31, 0x5F, 0x76, 0x36, 0x32, 0x00, 0x01, 0x07, 0x69, 0x6D,

                                0x70, 0x6F, 0x72, 0x74, 0x73, 0x0C, 0x69, 0x6D, 0x70, 0x6F,

                                0x72, 0x74, 0x5F, 0x32, 0x5F, 0x76, 0x35, 0x30, 0x00, 0x00,

                                0x07, 0x69, 0x6D, 0x70, 0x6F, 0x72, 0x74, 0x73, 0x0C, 0x69,

                                0x6D, 0x70, 0x6F, 0x72, 0x74, 0x5F, 0x33, 0x5F, 0x76, 0x35,

                                0x31, 0x00, 0x02, 0x07, 0x69, 0x6D, 0x70, 0x6F, 0x72, 0x74,

                                0x73, 0x0C, 0x69, 0x6D, 0x70, 0x6F, 0x72, 0x74, 0x5F, 0x34,

                                0x5F, 0x76, 0x35, 0x37, 0x00, 0x01, 0x03, 0x01, 0x00, 0x04,

                                0x04, 0x01, 0x70, 0x00, 0x0A, 0x05, 0x01, 0x00, 0x06, 0x01,

                                0x00, 0x07, 0x07, 0x01, 0x03, 0x77, 0x74, 0x30, 0x01, 0x00,

                                0x09, 0x0D, 0x01, 0x02, 0x00, 0x41, 0x00, 0x0B, 0x00, 0x05,

                                0x00, 0x01, 0x02, 0x03, 0x04, 0x0A, 0x01, 0x00,

                            ])),

                            { imports: {

                                import_0_v56: f56,

                                import_1_v62: f62,

                                import_2_v50: f50,

                                import_3_v51: f51,

                                import_4_v57: f57,

                            } });

                        }

                    }

                }

            },

        };

        const v88 = [NaN,0.7158229625877318,Infinity,-714130.8683171929,3.0,89.88312061607235,1000000000000.0,Infinity];

        const v91 = new Int16Array(64);

        const v92 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

            0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

            0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

            0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

            0x01, 0x00,

        ])));

        Uint16Array(v91, v88, 64, Uint16Array);

        const v98 = {

            p(a96, a97) {

                v0 ^= 64;

            },

        };

    }

    for (let v99 = 0; v99 < 5; v99++) {

        ("p").search(f8);

    }

}

const v105 = new Worker(f4, { type: "function" });

v105.getMessage();