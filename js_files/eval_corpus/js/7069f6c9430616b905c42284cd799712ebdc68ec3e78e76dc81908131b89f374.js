
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    function f4() {

        /\u{12345}\u{23456}/dvi;

        const v10 = {

            toString(a7) {

                let v6 = this;

                const v9 = {

                    valueOf() {

                        v6 += this;

                    },

                };

            },

        };

    }

    ("p").search(f4);

}

const v16 = new Worker(f0, { type: "function" });

v16.getMessage();