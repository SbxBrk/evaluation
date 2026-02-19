
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    function f4() {

        const v5 = `

            /\u{12345}\u{23456}/dvi;

        `;

        [-44881n];

        const v9 = {};

        const v10 = [NaN,0.7158229625877318,Infinity,-714130.8683171929,3.0,89.88312061607235,1000000000000.0,Infinity];

        const v13 = new Int16Array(a2, 64);

        Uint16Array(v13, v10, 64, Uint16Array);

        const v18 = {

            next() {

                return {};

            },

        };

        return Uint16Array;

    }

    for (let v19 = 0; v19 < 5; v19++) {

        ("p").search(f4);

    }

    return f4;

}

const v25 = new Worker(f0, { type: "function" });

v25.getMessage();