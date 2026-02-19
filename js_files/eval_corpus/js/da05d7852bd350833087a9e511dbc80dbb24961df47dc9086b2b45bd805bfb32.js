
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    function f4(a5) {

        const v7 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

            0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x04,

            0x01, 0x60, 0x00, 0x00, 0x03, 0x02, 0x01, 0x00, 0x04, 0x01,

            0x00, 0x05, 0x01, 0x00, 0x06, 0x01, 0x00, 0x07, 0x06, 0x01,

            0x02, 0x77, 0x30, 0x00, 0x00, 0x09, 0x01, 0x00, 0x0A, 0x04,

            0x01, 0x02, 0x00, 0x0B,

        ])));

        const v8 = v7.exports;

        function f11(a12, a13, a14) {

            const v15 = a13 >> a13;

            const v16 = v15 - v15;

            const v17 = { h: v16 };

            return 2147483648;

        }

        f11(10, 2147483648);

        f11(2147483648, f11);

        v8.w0();

        return a5;

    }

    %OptimizeFunctionOnNextCall(f4);

    f4(f0);

    return a3;

}

f0();

f0();