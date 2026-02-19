
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

}

const v2 = [2.2250738585072014e-308,NaN,1e-15,0.7821712064402617,-6.737587297378937e+307,1000000000000.0,-2.0];

with (Date) {

    function f3(a4, a5, a6) {

        function f7(a8) {

            function f9(a10) {

                return f9;

            }

            new BigInt64Array(C1);

            const v15 = Array(a6);

            2.220446049250313e-16 + f3;

            Math.cbrt(Date);

            Math.log(v2);

            let v21 = new WebAssembly.Global({ value: "f32", mutable: false }, -2.220446e-16);

            Symbol.unscopables.description;

            Symbol.for(a4);

            Symbol.for(Symbol.description);

            Symbol[Symbol] = f9;

            Symbol.description;

            Symbol.for(Symbol, C1);

            function F29(a31, a32) {

                if (!new.target) { throw 'must be called with new'; }

            }

            new F29(f3, v2, f3, Date);

            new F29(Symbol);

            ("63515").constructor.fromCodePoint("63515", 12);

            Symbol[Symbol] = Symbol;

            const v39 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

                0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

                0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

                0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

                0x01, 0x00,

            ])));

            v39.exports;

            const v42 = {

                __proto__: v15,

                [Symbol]() {

                },

            };

        }

        f7(a6);

        const v45 = Symbol.dispose;

        const v47 = {

            [v45]() {

            },

        };

        using v48 = v47;

        return a6;

    }

    const v49 = f3();

    f3(v49, v49, C1);

    %OptimizeFunctionOnNextCall(f3);

    f3(C1, v2, f3);

}