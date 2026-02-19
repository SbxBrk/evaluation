
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}

class C2 {

    m(a4) {

        function f5(a6, a7) {

            const v10 = {

                set b(a9) {

                    super[a9] = this;

                },

            };

            class C11 {

            }

            function f12(a13, a14, a15) {

                const v16 = { [C11]: a13 };

            }

            Object.defineProperty(C0, -1024n, { configurable: true, value: a4 });

            ([-653780.6925575812,1000.0]).toString();

            [] = a6;

            return a6;

        }

        new Worker(f5, { type: "function" });

    }

}

const v23 = new C2();

v23.m();