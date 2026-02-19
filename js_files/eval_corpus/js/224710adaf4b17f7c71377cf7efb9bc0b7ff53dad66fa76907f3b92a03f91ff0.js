
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F1(a3, a4, a5, a6) {

    if (!new.target) { throw 'must be called with new'; }

}

class C7 {

}

const v8 = [2.2250738585072014e-308,NaN,1e-15,0.7821712064402617,-6.737587297378937e+307,1000000000000.0,-2.0];

with (Date) {

    function f10(a11, a12, a13) {

        function f14(a15) {

            function f16(a17) {

                return a17;

            }

            eval = f10;

            new BigInt64Array(C7);

            const v23 = Array(a13);

            2.220446049250313e-16 + f10;

            Math.cbrt(Date);

            Math.log(v8);

            let v29 = new WebAssembly.Global({ value: "f32", mutable: false }, -2.220446e-16);

            Symbol.for(Symbol.unscopables.description);

            Symbol.description;

            Symbol.for();

            Symbol[Symbol] = f16;

            Symbol.description;

            Symbol.for(Symbol, C7);

            function F37(a39, a40) {

                if (!new.target) { throw 'must be called with new'; }

            }

            new F37(f10, v8);

            new F37(Symbol);

            ("63515").constructor.fromCodePoint("63515", 12);

            this.console;

            Symbol[Symbol] = Symbol;

            const v50 = {

                __proto__: v23,

                ...v8,

                b: f10,

                [undefined]: F1,

                d: f10,

                [Symbol]() {

                },

            };

            return v50;

        }

        f14(a11);

        const v53 = Symbol.dispose;

        const v55 = {

            [v53]() {

            },

        };

        using v56 = v55;

        return v56;

    }

    const v57 = f10(C7, Date, f10);

    f10(v57, v57, f10);

    %OptimizeFunctionOnNextCall(f10);

    f10(C7, v57, C7);

}