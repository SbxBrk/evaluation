
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [0.42192757835758177,0.3195563544359089,-541.0538150030144];

let v1 = 5;

let v2 = 3;

function f3(a4, a5) {

    const v7 = new WeakSet();

    v1 = v7;

    v2 |= v1;

    class C8 {

        static #m(a10) {

            const v15 = {

                [v0](a12, a13) {

                    v1 = 0;

                },

            };

        }

    }

    return a5;

}

new Worker(f3, { type: "function" });