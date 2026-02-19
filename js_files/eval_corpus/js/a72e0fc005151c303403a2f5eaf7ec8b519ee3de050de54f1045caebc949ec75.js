
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    function f4() {

        const v6 = [1,1084355500,65535,4294967295,2,-60688,10000];

        const v7 = v6();

        const v9 = Uint8ClampedArray();

        for (const v11 in "2") {

            try {

                let v14;

                try { v14 = Int32Array.join(); } catch (e) {}

                function f16() {

                    const v18 = (4n <= 4n) && v14;

                    v18 ?? v18;

                    return v18;

                }

                f16();

                f16();

                %OptimizeFunctionOnNextCall(f16);

                f16();

            } catch(e23) {

            } finally {

                try {

                const t0 = "MIN_VALUE";

                t0("2", v11, v11, "MIN_VALUE");

                } catch (e) {}

            }

            new v7(1994075553, v11, v6, v9, "MIN_VALUE", v11);

        }

        const v26 = {};

    }

    for (let v27 = 0; v27 < 5; v27++) {

        ("p").search(f4);

    }

}

const v33 = new Worker(f0, { type: "function" });

v33.getMessage();