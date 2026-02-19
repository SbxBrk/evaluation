
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

}

new C1(-10n);

class C3 {

}

function f5(a6, a7, a8) {

    class C9 {

        constructor(a11) {

            "undefined" >>> "undefined";

            const v19 = { f: 0, ...4, b: "undefined", [0]: 257 };

            const v22 = new Uint32Array(3127);

            function f24() {

                return v22;

            }

            class C25 {

                static set d(a27) {

                }

                static get d() {

                    eval();

                }

            }

            [BigInt64Array,f24,...BigInt64Array] = f24();

        }

    }

    new C9();

}

new Worker(f5, { type: "function" });