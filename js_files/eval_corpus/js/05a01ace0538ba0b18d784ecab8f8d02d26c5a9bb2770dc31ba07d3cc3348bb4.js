
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2() {

}

function f3(a4, a5, a6) {

    function f7() {

        const v10 = /abc?/musg;

        const v11 = /ab\b\d\bcd/mvsgi;

        function f12(a13, a14) {

            v11.flags;

            a14.flags;

            const v19 = {

                p(a18) {

                    return a13;

                },

            };

        }

        f12();

        f12(v11, v10);

        const v22 = [-65536n];

        [[],7,v22];

        Math.atan2(-33990, 268435456);

        Math.hypot(-65536n);

        const v31 = +1000000.0;

        Math.trunc(v31);

        Math.fround(v31);

        Math.log10(-65536n);

        const v35 = [1,1084355500,65535,4294967295,2,-60688,10000];

        const v36 = f2();

        const v37 = Uint8ClampedArray();

        for (const v39 in "2") {

            try {

            } catch(e41) {

            } finally {

                try {

                const t0 = "MIN_VALUE";

                t0("2", v39, v39, "MIN_VALUE");

                } catch (e) {}

            }

            new v36(1994075553, v39, v35, v37, "MIN_VALUE", v39);

        }

        const v52 = {

            valueOf(a45, a46, a47, a48) {

                [];

                for (const v51 in "e") {

                }

            },

        };

        function f53(a54) {

            function f56(a57) {

                const v58 = %WasmArray();

            }

            function f59(a60, a61, a62) {

                try { a62.call(this); } catch (e) {}

            }

            const v67 = {

                get d() {

                    try { JSON.parse(); } catch (e) {}

                },

            };

        }

        try {

            f53();

        } catch(e69) {

        }

        try {

            f53();

        } catch(e71) {

        }

    }

    for (let v72 = 0; v72 < 5; v72++) {

        ("p").search(f7);

    }

}

const v78 = new Worker(f3, { type: "function" });

v78.getMessage();