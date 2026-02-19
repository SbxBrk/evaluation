
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0(a2, a3, a4, a5) {

    if (!new.target) { throw 'must be called with new'; }

    class C8 extends Uint8ClampedArray {

        constructor(a10, a11) {

            super();

            function f12() {

                try {

                    this[Float64Array] = Float64Array;

                    Symbol.dispose;

                    using v16 = {};

                } catch(e17) {

                }

                return f12;

            }

            %OptimizeMaglevOnNextCall(f12);

            f12();

        }

    }

    new C8(a4, F0);

    new C8();

}

new F0(F0, F0, F0, F0);