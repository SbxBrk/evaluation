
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

                return a4;

            }

            new BigInt64Array();

            const v15 = Array(a6);

            2.220446049250313e-16 + f3;

            Math.cbrt(Date);

            Math.log(v2);

            let v21 = new WebAssembly.Global({ value: "f32", mutable: false }, -2.220446e-16);

            Symbol.unscopables.description;

            Symbol.for();

            Symbol.for(Symbol);

            Symbol[Symbol] = f9;

            Symbol.description;

            Symbol.for(Symbol, C1);

            function F28(a30, a31) {

                if (!new.target) { throw 'must be called with new'; }

            }

            new F28(f3, v2, f3, Date);

            new F28(Symbol);

            new SharedArrayBuffer();

            new Float64Array();

            ("63515").constructor.fromCodePoint("63515", 12);

            Symbol[Symbol] = Symbol;

            const v43 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

                0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x11,

                0x03, 0x60, 0x00, 0x01, 0x6F, 0x60, 0x01, 0x6F, 0x01, 0x6F,

                0x60, 0x03, 0x6F, 0x6F, 0x6F, 0x01, 0x6F, 0x02, 0x43, 0x03,

                0x07, 0x69, 0x6D, 0x70, 0x6F, 0x72, 0x74, 0x73, 0x0B, 0x69,

                0x6D, 0x70, 0x6F, 0x72, 0x74, 0x5F, 0x30, 0x5F, 0x76, 0x30,

                0x00, 0x00, 0x07, 0x69, 0x6D, 0x70, 0x6F, 0x72, 0x74, 0x73,

                0x0B, 0x69, 0x6D, 0x70, 0x6F, 0x72, 0x74, 0x5F, 0x31, 0x5F,

                0x76, 0x39, 0x00, 0x01, 0x07, 0x69, 0x6D, 0x70, 0x6F, 0x72,

                0x74, 0x73, 0x0B, 0x69, 0x6D, 0x70, 0x6F, 0x72, 0x74, 0x5F,

                0x32, 0x5F, 0x76, 0x33, 0x00, 0x02, 0x03, 0x01, 0x00, 0x04,

                0x04, 0x01, 0x70, 0x00, 0x0A, 0x05, 0x01, 0x00, 0x06, 0x01,

                0x00, 0x07, 0x07, 0x01, 0x03, 0x77, 0x74, 0x30, 0x01, 0x00,

                0x09, 0x0D, 0x01, 0x02, 0x00, 0x41, 0x00, 0x0B, 0x00, 0x05,

                0x00, 0x01, 0x00, 0x01, 0x02, 0x0A, 0x01, 0x00,

            ])),

            { imports: {

                import_0_v0: Date,

                import_1_v9: f9,

                import_2_v3: f3,

            } });

            v43.exports;

            const v46 = {

                __proto__: v15,

                [Symbol]() {

                },

            };

            return v15;

        }

        f7(f7);

        const v49 = Symbol.dispose;

        const v51 = {

            [v49]() {

            },

        };

        using v52 = v51;

        return v52;

    }

    f3(C1, f3(), C1);

    %OptimizeFunctionOnNextCall(f3);

    f3();

}