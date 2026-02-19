
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3) {

    return f1;

}

const v4 = f1(null, null);

f1();

f1(null, v4);

function f9(a10, a11, a12) {

    a11 ?? a11;

    function f14(a15) {

        a15 ?? a15;

        const v18 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

            0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x04,

            0x01, 0x60, 0x00, 0x00, 0x03, 0x02, 0x01, 0x00, 0x04, 0x01,

            0x00, 0x05, 0x01, 0x00, 0x06, 0x01, 0x00, 0x07, 0x06, 0x01,

            0x02, 0x77, 0x30, 0x00, 0x00, 0x09, 0x01, 0x00, 0x0A, 0x04,

            0x01, 0x02, 0x00, 0x0B,

        ])));

        try { v18.constructor(v18); } catch (e) {}

        const v20 = v18.exports;

        let v21;

        try { v21 = v20(); } catch (e) {}

        v21 ?? v21;

        let v23;

        try { v23 = v20.w0(a12, f14); } catch (e) {}

        v23 ?? v23;

        const v25 = [4096,512,-3];

        function f26(a27) {

            return v25;

        }

        const v28 = [0.29320029455058827,169.47044626769048,293.3291998537377,-1.7976931348623157e+308,2.220446049250313e-16,1.7112838441019946e+308,918.5317832226006];

        function f29() {

            const v30 = [4,-61572,9,1957989437,1073741824,128,-2];

            let v31 = 4294967296;

            v31--;

            const v34 = ([-150175.65700318338,41357.99614778522,-7.925147192383583e+307,-1e-15,-310.002061066736,-1.0753367136516623,1.0]).fill;

            v34.name;

            v34.length = v34;

            try { v34.toPrecision(v28); } catch (e) {}

            [v31,v31];

            const v40 = {

                valueOf(a39) {

                    return a39;

                },

            };

            for (let v41 = 0; v41 < 5; v41++) {

                v41 + v41;

                const v43 = v30[1587200051];

                v43 ?? v43;

                WeakMap.e = WeakMap;

                class C46 extends WeakMap {

                }

            }

            return f9;

        }

        f29.length;

        const v48 = f29();

        try { v48.apply(Uint16Array, 1587200051); } catch (e) {}

        f29();

        return f9;

    }

    %OptimizeFunctionOnNextCall(f14);

    return f14();

}

f9();

f9();