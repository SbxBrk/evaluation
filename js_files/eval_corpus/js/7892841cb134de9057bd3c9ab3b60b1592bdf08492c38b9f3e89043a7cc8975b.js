
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    class C4 {

    }

    const v5 = [2.2250738585072014e-308,NaN,1e-15,0.7821712064402617,-6.737587297378937e+307,1000000000000.0,-2.0];

    with (Date) {

        function f7(a8, a9, a10) {

            function f11(a12) {

                function f13(a14) {

                    return f13;

                }

                NEGATIVE_INFINITY = f7;

                new BigInt64Array(C4);

                const v20 = Array(a10);

                2.220446049250313e-16 + f7;

                Math.cbrt(Date);

                Math.log(v5, a2);

                let v26 = new WebAssembly.Global({ value: "f32", mutable: false }, -2.220446e-16);

                Symbol.f;

                Symbol.for(a8);

                Symbol.description;

                Symbol[Symbol] = f13;

                Symbol.description;

                function F31(a33, a34) {

                    if (!new.target) { throw 'must be called with new'; }

                }

                new F31(f7, v5);

                new F31(Symbol);

                Symbol[Symbol] = Symbol;

                const v37 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

                    0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

                    0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

                    0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

                    0x01, 0x00,

                ])));

                const v38 = { __proto__: v20 };

                return f11;

            }

            f11();

            const v41 = Symbol.dispose;

            const v43 = {

                [v41]() {

                },

            };

            using v44 = v43;

            return Symbol;

        }

        %OptimizeFunctionOnNextCall(f7);

        f7();

    }

    return a3;

}

f0(f0, f0, f0);

f0();