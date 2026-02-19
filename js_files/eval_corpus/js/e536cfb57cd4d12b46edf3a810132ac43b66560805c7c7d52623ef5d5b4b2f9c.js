
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-1.0,491.03636967428906,0.4095215093116583];

const v1 = /q/mudgiy;

function f3(a4, a5, a6) {

    function f7() {

        const v8 = `

            /\u{12345}\u{23456}/dvi;

        `;

        const v11 = [-44881n];

        const v12 = {};

        const v13 = [NaN,0.7158229625877318,Infinity,-714130.8683171929,3.0,89.88312061607235,1000000000000.0,Infinity];

        Uint16Array(Int16Array, v13, 64, WeakMap);

        const v20 = {

            next() {

                const v19 = {

                    d: this,

                    b: v13,

                    e: v0,

                    __proto__: v1,

                    ...v11,

                };

                return v19;

            },

        };

        return v0;

    }

    return ("p").search(f7);

}

const v25 = { type: "function" };

const v26 = new Worker(f3, v25);

v26.getMessage("function", v26, v25);