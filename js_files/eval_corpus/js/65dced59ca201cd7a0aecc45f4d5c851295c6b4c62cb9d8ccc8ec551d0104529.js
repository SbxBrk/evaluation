
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {

    function f3(a4, a5) {

        function f7() {

            for (let i = 0; i < 5; i++) {

                try { undefined.m(a1); } catch (e) {}

            }

            return a5;

        }

        class C9 {

            constructor(a11, a12) {

                const v19 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

                    0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x0A,

                    0x01, 0x60, 0x05, 0x7D, 0x7C, 0x7C, 0x7C, 0x7C, 0x01, 0x7D,

                    0x03, 0x02, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

                    0x06, 0x01, 0x00, 0x07, 0x06, 0x01, 0x02, 0x77, 0x30, 0x00,

                    0x00, 0x09, 0x01, 0x00, 0x0A, 0x04, 0x01, 0x02, 0x00, 0x0B,

                ])));

            }

        }

        try { new C9(a2, f0); } catch (e) {}

        f7();

        f7();

        return a1;

    }

    f3(f0, a1);

    f3(a1, f0);

    const v26 = Symbol.dispose;

    const v28 = {

        [v26]() {

        },

    };

    using v29 = v28;

    f3();

    return f0;

}

f0();

class C32 {

    constructor(a34, a35) {

        this.e();

        %OptimizeFunctionOnNextCall(f0);

    }

    e = f0;

}

const v37 = new C32();

const t50 = v37.e;

t50();