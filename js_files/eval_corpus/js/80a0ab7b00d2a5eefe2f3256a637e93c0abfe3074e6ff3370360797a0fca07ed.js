
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [];

function f1(a2, a3) {

}

const v4 = [-1000000000000.0,-1.2553205884317485e+307,-0.0,-822402.0336614859,-8.410697402608687,-3.0,3.1309893768697044e+307,-4.0,1000000000000.0];

const v5 = [-1000000.0,-1000.0,-3.0719532398792864e+307,-863071.7549762516,-976.0905945321032];

function f6() {

}

let v9 = 9;

function f10(a11, a12) {

}

function f13(a14, a15, a16) {

    function f17() {

        const v20 = gc();

        const v21 = a14?.[a16];

        const v24 = 141 < 2275;

        class C25 {

            toString(a27, a28) {

                try {

                    this.setSeconds(v0, a28, f6, 141);

                } catch(e30) {

                }

                super.h = f13;

                v4["push"](f1, f17);

                const v33 = %WasmArray();

                return this;

            }

        }

        const v34 = C25();

        const t27 = v24.constructor;

        const v36 = t27();

        JSON.stringify(C25, v34, v36);

        delete v21?.[v20];

        const v123 = {

            maxByteLength: 1000,

            f: f10,

            set e(a41) {

            },

            toString(a43, a44, a45, a46) {

                try { this.toString(); } catch (e) {}

                function f48(a49, a50, a51, a52) {

                    const v53 = `

                        let v54 = -9223372036854775807;

                        --v54;

                    `;

                    const v57 = eval();

                    const v58 = { ...this };

                    class C59 {

                    }

                    const v61 = Int8Array(Int8Array);

                    class C62 {

                    }

                    function f64(a65, a66) {

                        function f67() {

                            return a65;

                        }

                        function f68(a69, a70) {

                            return a70;

                        }

                        function f73() {

                            return "test";

                        }

                        function f74(a75, a76, a77) {

                            const v78 = a76 ?? a76;

                            function f79(a80, a81, a82) {

                                const t26 = "test";

                                t26.toString = f48;

                                a81?.[8];

                                C59[a15] = a81;

                                a15 !== true;

                                a80 / a80;

                            }

                            let v87;

                            try { v87 = f79(-754.3081612821431, Float32Array, C62); } catch (e) {}

                            let v88;

                            try { v88 = v87(f68, C62, v61); } catch (e) {}

                            const v89 = a76 ?? a76;

                            v89.arguments;

                            v89.h = v89;

                            v89.a = v89;

                            Float32Array.d = Float32Array;

                            const v91 = a76 ?? a76;

                            const v92 = v91.caller;

                            const t43 = "test";

                            t43[1073741824] = v91;

                            try { v91.blink(f79, v88, v92); } catch (e) {}

                            const v94 = a76 ?? a76;

                            ("test")["rJhf"];

                            v5.length = a14;

                            function F96(a98, a99, a100, a101) {

                                if (!new.target) { throw 'must be called with new'; }

                                this.b = v36;

                            }

                            new F96(a49, a43, "NeV", v58);

                            new F96(v78, a52, "test", v57);

                            new F96(v4, 2275, a45, v4);

                            let v105;

                            try { v105 = v94.from(v78, Int8Array); } catch (e) {}

                            const v106 = new Float32Array(v105, a65, v91);

                            const v107 = v106.constructor;

                            v107.name = v107;

                            const v108 = new v107();

                            try { v108.reduceRight(); } catch (e) {}

                            v108.findLast(v91);

                            v106.includes();

                            const v112 = v94 ?? v94;

                            function f113(a114, a115) {

                                const v116 = { [a114]: a43 };

                            }

                            f113(f74);

                            f113(f113(f79, v112), "test");

                            v94?.c;

                            const v122 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

                                0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x12,

                                0x03, 0x60, 0x00, 0x01, 0x6F, 0x60, 0x03, 0x6F, 0x6F, 0x6F,

                                0x01, 0x6F, 0x60, 0x02, 0x6F, 0x6F, 0x01, 0x6F, 0x02, 0x74,

                                0x05, 0x07, 0x69, 0x6D, 0x70, 0x6F, 0x72, 0x74, 0x73, 0x0C,

                                0x69, 0x6D, 0x70, 0x6F, 0x72, 0x74, 0x5F, 0x30, 0x5F, 0x76,

                                0x37, 0x33, 0x00, 0x00, 0x07, 0x69, 0x6D, 0x70, 0x6F, 0x72,

                                0x74, 0x73, 0x0C, 0x69, 0x6D, 0x70, 0x6F, 0x72, 0x74, 0x5F,

                                0x31, 0x5F, 0x76, 0x37, 0x39, 0x00, 0x01, 0x07, 0x69, 0x6D,

                                0x70, 0x6F, 0x72, 0x74, 0x73, 0x0C, 0x69, 0x6D, 0x70, 0x6F,

                                0x72, 0x74, 0x5F, 0x32, 0x5F, 0x76, 0x36, 0x37, 0x00, 0x00,

                                0x07, 0x69, 0x6D, 0x70, 0x6F, 0x72, 0x74, 0x73, 0x0C, 0x69,

                                0x6D, 0x70, 0x6F, 0x72, 0x74, 0x5F, 0x33, 0x5F, 0x76, 0x36,

                                0x38, 0x00, 0x02, 0x07, 0x69, 0x6D, 0x70, 0x6F, 0x72, 0x74,

                                0x73, 0x0C, 0x69, 0x6D, 0x70, 0x6F, 0x72, 0x74, 0x5F, 0x34,

                                0x5F, 0x76, 0x37, 0x34, 0x00, 0x01, 0x03, 0x01, 0x00, 0x04,

                                0x04, 0x01, 0x70, 0x00, 0x0A, 0x05, 0x01, 0x00, 0x06, 0x01,

                                0x00, 0x07, 0x07, 0x01, 0x03, 0x77, 0x74, 0x30, 0x01, 0x00,

                                0x09, 0x0D, 0x01, 0x02, 0x00, 0x41, 0x00, 0x0B, 0x00, 0x05,

                                0x00, 0x01, 0x02, 0x03, 0x04, 0x0A, 0x01, 0x00,

                            ])),

                            { imports: {

                                import_0_v73: f73,

                                import_1_v79: f79,

                                import_2_v67: f67,

                                import_3_v68: f68,

                                import_4_v74: f74,

                            } });

                        }

                    }

                }

            },

        };

        new Int16Array(64);

        const v127 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

            0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

            0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

            0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

            0x01, 0x00,

        ])));

        const v131 = {

            p(a129, a130) {

                v9 ^= 64;

            },

        };

    }

    ("p").search(f17);

}

const v137 = new Worker(f13, { type: "function" });

v137.getMessage();