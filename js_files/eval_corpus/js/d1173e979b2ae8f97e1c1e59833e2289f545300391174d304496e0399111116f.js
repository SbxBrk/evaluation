
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f4() {

}

function f5(a6, a7, a8) {

    function f9() {

        const v12 = [-65536n];

        [[],7,v12,v12,a8];

        Math.atan2(-33990, 268435456);

        Math.hypot(-65536n);

        const v21 = +1000000.0;

        Math.trunc(v21);

        Math.fround(v21);

        Math.log10(-65536n);

        f4 << 1000000.0;

        const v26 = [1,1084355500,65535,4294967295,2,-60688,10000];

        const v27 = f4();

        const v28 = new Uint8ClampedArray();

        for (const v30 in "2") {

            try {

            } catch(e32) {

            } finally {

                try {

                const t0 = "MIN_VALUE";

                t0("2", v30, v30, "MIN_VALUE");

                } catch (e) {}

            }

            new v27(1994075553, v30, ...v26, ...v28, "MIN_VALUE", v30);

        }

        const v43 = {

            [1467691842n]: -65536n,

            valueOf(a37, a38, a39, a40) {

                a37[Symbol];

                return 3447;

            },

        };

        function f44(a45) {

            function f47(a48) {

                const v49 = %WasmArray();

            }

            this.onmessage = f47;

            const v50 = { get: f5 };

        }

        const v52 = [-65536n];

        const v53 = { arguments: v52, type: "function" };

        try {

            f44(135);

        } catch(e55) {

        }

        try {

            f44(1.5689654996257726e+308);

        } catch(e58) {

        }

        return a8;

    }

    for (let v59 = 0; v59 < 5; v59++) {

        ("p").search(f9);

    }

}

const v65 = new Worker(f5, { type: "function" });

v65.getMessage();