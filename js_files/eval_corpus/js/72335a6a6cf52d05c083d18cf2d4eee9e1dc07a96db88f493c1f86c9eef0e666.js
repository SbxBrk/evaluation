
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}

const v1 = [2.2250738585072014e-308,NaN,1e-15,0.7821712064402617,-6.737587297378937e+307,1000000000000.0,-2.0];

with (Date) {

    function f3(a4, a5, a6) {

        function f7(a8) {

            function f9(a10) {

                return a10;

            }

            eval = f3;

            new BigInt64Array(C0);

            const v16 = Array(a6);

            2.220446049250313e-16 + f3;

            Math.cbrt(Date);

            Math.log(v1);

            let v22 = new WebAssembly.Global({ value: "f32", mutable: false }, -2.220446e-16);

            Symbol.unscopables.description;

            Symbol.for(a4);

            Symbol.description;

            Symbol.for();

            Symbol[Symbol] = f9;

            Symbol.description;

            Symbol.for(Symbol, C0);

            function F30(a32, a33) {

                if (!new.target) { throw 'must be called with new'; }

            }

            new F30(f3, v1);

            new F30(Symbol);

            ("63515").constructor.fromCodePoint("63515", 12);

            Symbol[Symbol] = Symbol;

            const v40 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

                0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

                0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

                0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

                0x01, 0x00,

            ])));

            v40.exports;

            const v43 = {

                __proto__: v16,

                [Symbol]() {

                },

            };

            return f3;

        }

        f7();

        const v46 = Symbol.dispose;

        const v48 = {

            [v46]() {

            },

        };

        using v49 = v48;

        return f7;

    }

    f3(f3, f3(), Date);

    %OptimizeFunctionOnNextCall(f3);

    f3(v1, f3, C0);

}