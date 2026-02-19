
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C2 extends Uint32Array {

}

function F3(a5, a6, a7) {

    if (!new.target) { throw 'must be called with new'; }

    function f8(a9, a10, a11) {

        function f12() {

            C2.byteLength |= Float64Array;

            const v18 = {

                get g() {

                    const v16 = 3 || 6;

                    return v16 || v16;

                },

            };

            [4,-61572,9,1957989437,1073741824,128,-2] || 4294967295;

            const v22 = /TB(?<a>.)\k<a>abc|def|ghi(ab)\1[\cA](?:a{5,1000000}){3,1000000}/mudgy;

            const v25 = {

                valueOf() {

                    return this || this;

                },

            };

            return v22;

        }

        return ("p").search(f12);

    }

    const v31 = new Worker(f8, { type: "function" });

    v31.getMessage(Worker, v31);

}

new F3(Uint32Array, C2, F3);