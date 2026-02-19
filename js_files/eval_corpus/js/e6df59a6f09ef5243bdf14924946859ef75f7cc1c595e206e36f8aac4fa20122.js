
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    const v4 = [-1e-15,-139382.85267771594,8.233850955370339e+307,-Infinity,0.15295472516500008,605.2416962524546,-1.0];

    function f5() {

        const v9 = {

            lastIndexOf(a7) {

                a7.arguments;

                return f0;

            },

        };

        v9.lastIndexOf(f5);

        return v9;

    }

    f5(v4);

    const t12 = this.Float16Array;

    const v14 = new t12();

    v14[4] = v14;

    function f15() {

        return f0;

    }

    class C16 extends f15 {

    }

    return f0;

}

f0(f0, f0(), f0);

%OptimizeFunctionOnNextCall(f0);

f0();