
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

    constructor(a3) {

        function f4() {

            function f5(a6) {

            }

            const v16 = {

                toString(a10, a11, a12, a13) {

                },

                defineProperty: f5,

                ...this,

                getOwnPropertyDescriptor: f5,

                set b(a15) {

                    super[a15] = this;

                },

                setPrototypeOf: f5,

            };

        }

        new Worker(f4, { type: "function" });

    }

}

new C1();

new C1();

new C1();