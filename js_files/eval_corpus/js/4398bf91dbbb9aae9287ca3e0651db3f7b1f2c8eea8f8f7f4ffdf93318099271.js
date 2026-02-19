
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {

    function f5(a6) {

        const v8 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

            0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x04,

            0x01, 0x60, 0x00, 0x00, 0x03, 0x02, 0x01, 0x00, 0x04, 0x01,

            0x00, 0x05, 0x01, 0x00, 0x06, 0x01, 0x00, 0x07, 0x06, 0x01,

            0x02, 0x77, 0x30, 0x00, 0x00, 0x09, 0x01, 0x00, 0x0A, 0x04,

            0x01, 0x02, 0x00, 0x0B,

        ])));

        const v9 = v8.exports;

        try { v9(); } catch (e) {}

        try { v9.w0(a4, f5, f5); } catch (e) {}

        const v12 = [4096,512,-3];

        function f13(a14) {

            return v12;

        }

        const v15 = [0.29320029455058827,169.47044626769048,293.3291998537377,-1.7976931348623157e+308,2.220446049250313e-16,1.7112838441019946e+308,918.5317832226006];

        function f16() {

            const v17 = [4,-61572,9,1957989437,1073741824,128,-2];

            const v20 = ([-150175.65700318338,41357.99614778522,-7.925147192383583e+307,-1e-15,-310.002061066736,-1.0753367136516623,1.0]).fill;

            v20.length = v20;

            try { v20.toPrecision(v15); } catch (e) {}

            [4294967296,4294967296];

            const v25 = {

                valueOf(a24) {

                    return 1587200051;

                },

            };

            for (let v26 = 0; v26 < 5; v26++) {

                v17[1587200051];

                class C29 extends WeakMap {

                }

            }

            return f1;

        }

        f16();

        f16();

        return f1;

    }

    %OptimizeFunctionOnNextCall(f5);

    f5();

    return a3;

}

f1();

f1();