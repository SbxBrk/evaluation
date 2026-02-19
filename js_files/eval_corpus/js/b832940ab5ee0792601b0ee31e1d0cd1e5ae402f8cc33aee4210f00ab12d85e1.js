
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [1.8646591801654377,610735.3938440124,2.220446049250313e-16,2.220446049250313e-16,-803877.5786439585,3.690606508964181e+307,3.0];

const v1 = [-648228.03750135,0.1575038048735542,3.0,-503159.8671232369,-2.0];

function f2(a3, a4) {

    return { prototype: v0, b: v1, isConcatSpreadable: v1 };

}

const v7 = [f2(),v1];

function f9(a10, a11) {

}

function f13(a14, a15) {

    function f17(a18) {

        const v28 = {

            [Symbol]() {

                let v21 = 10;

                const v27 = {

                    next() {

                        v21--;

                        v21 == 0;

                        const v26 = { value: v21 };

                    },

                };

            },

        };

    }

    this.onmessage = f17;

    Uint8Array % f2;

}

const v31 = [v7,v7];

new Worker(f13, { arguments: v31, type: "function" });

new Worker(f9, { type: "function" });