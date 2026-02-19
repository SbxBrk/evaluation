
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [2.2250738585072014e-308,NaN,1e-15,0.7821712064402617,-6.737587297378937e+307,1000000000000.0,-2.0];

with (Date) {

    function f3(a4, a5, a6) {

        function f7(a8) {

            function f9(a10) {

                return 4.0;

            }

            Symbol.unscopables.description;

            Symbol.for(a5);

            Symbol.description;

            Symbol.for(a6);

            Symbol[Symbol] = f9;

            Symbol.description;

            Symbol.for(Symbol);

            function F19(a21, a22) {

                if (!new.target) { throw 'must be called with new'; }

                this.a = a21;

                this.f = a6;

                this.b = f9;

            }

            new F19(f3, v0);

            new F19(Symbol);

            Symbol[Symbol] = Symbol;

            Symbol.toPrimitive.description;

            Symbol.for(a4);

            const v29 = {

                [Symbol]() {

                },

            };

            return a4;

        }

        f7();

        f7();

        f7();

        new WeakSet();

        for (let v35 = 0; v35 < 5; v35++) {

            f3 >> a5;

        }

        const v38 = Symbol.dispose;

        const v40 = {

            [v38]() {

            },

        };

        using v41 = v40;

        for (const v42 in 4.0) {

        }

        return v0;

    }

    f3();

    f3(f3, Date, v0);

    %OptimizeFunctionOnNextCall(f3);

    f3();

}