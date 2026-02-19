
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {

}

function f1(a2, a3, a4) {

    function f5() {

        const v8 = [1,1084355500,65535,4294967295,2,-60688,10000];

        const v9 = f0();

        const v11 = new Uint8ClampedArray();

        for (const v13 in "2") {

            try {

            } catch(e15) {

            } finally {

                try {

                const t0 = "MIN_VALUE";

                t0("2", v13, v13, "MIN_VALUE");

                } catch (e) {}

            }

            new v9(1994075553, v13, ...v8, ...v11, "MIN_VALUE", v13);

        }

        const v19 = { [1467691842n]: -65536n };

        return a4;

    }

    for (let v20 = 0; v20 < 5; v20++) {

        ("p").search(f5);

    }

}

const v26 = new Worker(f1, { type: "function" });

v26.getMessage();