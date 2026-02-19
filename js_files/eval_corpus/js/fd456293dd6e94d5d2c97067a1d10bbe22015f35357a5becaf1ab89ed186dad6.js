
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

                return a4;

            }

            a4 &&= C0;

            new Array();

            2.220446049250313e-16 + f3;

            Math.cbrt(Date);

            Math.log(v1);

            let v19 = new WebAssembly.Global({ value: "f32", mutable: false }, -2.220446e-16);

            Symbol.unscopables.description;

            Symbol.for(a5);

            Symbol.description;

            Symbol.for(a8);

            Symbol[Symbol] = f9;

            Symbol.description;

            Symbol.for(Symbol);

            function F27(a29, a30) {

                if (!new.target) { throw 'must be called with new'; }

            }

            new F27(f3, v1);

            new F27(Symbol);

            Symbol[Symbol] = Symbol;

            const v34 = {

                [Symbol]() {

                },

            };

            return f3;

        }

        f7(f3);

        const v37 = Symbol.dispose;

        const v39 = {

            [v37]() {

            },

        };

        using v40 = v39;

        return f3;

    }

    f3(f3, C0, f3(f3, Date, f3));

    %OptimizeFunctionOnNextCall(f3);

    f3(f3, f3, f3);

}