
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
Date();

const v35 = {

    toString(a3, a4, a5, a6) {

        function f7(a8, a9, a10, a11) {

            for (let v12 = 0; v12 < 10; v12++) {

                const v22 = {

                    toString(a14, a15, a16, a17) {

                        const v21 = {

                            valueOf(a19) {

                                const v20 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

                                    0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

                                    0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

                                    0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

                                    0x01, 0x00,

                                ])));

                            },

                        };

                    },

                };

                class C24 extends Set {

                }

                new C24();

                const v27 = 1624924730 - 1624924730;

                function f28() {

                    -v27;

                }

                f28();

            }

            ({ ...this }).testRunner.quit();

        }

        f7();

    },

};

let v36 = 0;

for (let i = 0; i < 5; i++) {

    v36++;

}

v35.toString();