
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

                return f9;

            }

            let e = C0;

            eval = f3;

            new BigInt64Array(e);

            a4 &&= C0;

            const v17 = new Array(a6);

            2.220446049250313e-16 + f3;

            Math.cbrt(Date);

            Math.log(v1);

            let v23 = new WebAssembly.Global({ value: "f32", mutable: false }, -2.220446e-16);

            Symbol.unscopables.description;

            Symbol.for();

            Symbol.description;

            Symbol.for();

            Symbol[Symbol] = f9;

            Symbol.description;

            Symbol.for(Symbol, C0);

            function F31(a33, a34) {

                if (!new.target) { throw 'must be called with new'; }

            }

            new F31(f3, v1);

            new F31(Symbol);

            ("63515").constructor.fromCodePoint("63515", 12);

            this.console;

            Symbol[Symbol] = Symbol;

            const v44 = {

                __proto__: v17,

                [Symbol]() {

                },

            };

            return v44;

        }

        f7();

        const v47 = Symbol.dispose;

        const v49 = {

            [v47]() {

            },

        };

        using v50 = v49;

        return v1;

    }

    f3();

    f3();

    %OptimizeFunctionOnNextCall(f3);

    f3();

}