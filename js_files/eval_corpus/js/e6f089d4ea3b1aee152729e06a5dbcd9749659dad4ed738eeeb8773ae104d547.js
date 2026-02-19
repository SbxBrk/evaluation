
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [2.2250738585072014e-308,NaN,1e-15,0.7821712064402617,-6.737587297378937e+307,1000000000000.0,-2.0];

const v2 = 4.0 >>> 4.0;

with (Date) {

    function f4(a5, a6, a7) {

        function f8(a9) {

            function f10(a11) {

                return f10;

            }

            Symbol.unscopables.description;

            Symbol.for(a6);

            Symbol.description;

            Symbol.for(a5);

            Symbol[Symbol] = f10;

            Symbol.description;

            Symbol.for(Symbol);

            function F20(a22, a23) {

                if (!new.target) { throw 'must be called with new'; }

                this.a = a22;

                this.f = a7;

                this.b = f10;

            }

            new F20(f4, v0);

            new F20(Symbol);

            Symbol[Symbol] = Symbol;

            Symbol.toPrimitive.description;

            Symbol.for();

            const v30 = {

                [Symbol]() {

                },

            };

            return f4;

        }

        f8();

        f8(f8());

        new WeakSet();

        const v37 = Symbol.dispose;

        const v39 = {

            [v37]() {

            },

        };

        using v40 = v39;

        DataView.bind(v2);

        for (const v43 in 4.0) {

        }

        return f4;

    }

    f4();

    const v45 = f4();

    %OptimizeFunctionOnNextCall(f4);

    f4(v45, v0, f4);

}