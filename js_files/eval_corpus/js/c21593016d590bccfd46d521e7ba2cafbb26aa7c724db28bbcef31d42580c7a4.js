
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {

    function f3(a4) {

        function f5(a6) {

            class C8 {

            }

            const v9 = /W/dsgi;

            const v120 = {

                [v9]: f5,

                set e(a11) {

                },

                [Symbol]() {

                    const v25 = {

                        next() {

                            const v24 = {

                                toString(a15, a16, a17, a18) {

                                    function f19(a20, a21, a22, a23) {

                                        return this;

                                    }

                                    return a18;

                                },

                            };

                            return f3;

                        },

                    };

                    function f26() {

                        return C8;

                    }

                    [1925497043,1640172158,-4294967297,268435456,4294967297];

                    function f29() {

                    }

                    class C32 {

                        static {

                            try { this(this, a4, this); } catch (e) {}

                            try {

                            const t0 = "a";

                            t0(false);

                            } catch (e) {}

                        }

                        set e(a38) {

                        }

                    }

                    function F39(a41, a42) {

                        if (!new.target) { throw 'must be called with new'; }

                    }

                    const v43 = F39();

                    const v44 = F39();

                    function F45(a47, a48) {

                        if (!new.target) { throw 'must be called with new'; }

                    }

                    class C49 extends F45 {

                    }

                    function f50() {

                    }

                    function f51(a52) {

                        function f53() {

                            return f53;

                        }

                        return a4;

                    }

                    Object.defineProperty(C49, "p2", { configurable: true, enumerable: true, get: f50, set: f51 });

                    function f54(a55, a56, a57, a58) {

                        for (let v59 = 0; v59 < 5; v59++) {

                            [v59,,a57,...a55] = "g";

                            const v60 = { get: f26, has: f29 };

                        }

                        const v65 = {

                            o(a62, a63) {

                                super.valueOf();

                                return f0;

                            },

                        };

                        return f5;

                    }

                    const v66 = f54(v43, v44);

                    function f67(a68, a69) {

                        function f70(a71, a72, a73) {

                            function F74(a76, a77, a78, a79) {

                                if (!new.target) { throw 'must be called with new'; }

                            }

                            class C83 {

                                ["symbol"] = 2.4749643264609624e+307;

                                static {

                                    const v85 = super[-146.7273171781029];

                                    try { v85(2.4749643264609624e+307, -2.0, v85, v85, this); } catch (e) {}

                                }

                            }

                            return f70;

                        }

                        return a4;

                    }

                    v66.valueOf = f67;

                    class C87 extends F39 {

                        static {

                        }

                        [-2.0];

                        static n(a90, a91) {

                        }

                        constructor(a93, a94, a95, a96) {

                            super();

                            -0.0 || v66;

                        }

                    }

                    const v99 = [43680,-536870912,4294967297,9332,9223372036854775807,-9223372036854775808,-9,43727,1175231882];

                    const v100 = [-58284,14,-1073741824,7947,-1,255];

                    class C101 {

                        2981 = v99;

                        static #o(a103, a104, a105, a106) {

                        }

                    }

                    const v107 = C101();

                    const v108 = C101();

                    const v109 = %WasmArray();

                    function f110() {

                        return v66;

                    }

                    try { f110(); } catch (e) {}

                    const v112 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

                        0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

                        0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

                        0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

                        0x01, 0x00,

                    ])));

                    let v113;

                    try { v113 = v100.toSpliced(v107); } catch (e) {}

                    function F114(a116, a117, a118) {

                        if (!new.target) { throw 'must be called with new'; }

                    }

                    F114(v108, v113);

                },

            };

            return a4;

        }

        return f5;

    }

    const v124 = new Worker(f3, { type: "function" });

    return v124;

}

class C125 extends f0 {

}

new C125();