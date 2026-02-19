
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {

    const v5 = {

        p(a4) {

        },

    };

}

const v6 = f0();

function f7(a8, a9, a10) {

    function f11() {

        v6.b;

        const v17 = gc();

        const t11 = a8?.[a10];

        delete t11?.[v17];

        const v20 = { maxByteLength: 1000 };

        const v21 = [NaN,0.7158229625877318,Infinity,-714130.8683171929,3.0,89.88312061607235,1000000000000.0,Infinity];

        const v24 = new Int16Array(64);

        Uint16Array(v24, v21, 64, Uint16Array);

        const v27 = { [1467691842n]: -65536n };

    }

    for (let v28 = 0; v28 < 5; v28++) {

        ("p").search(f11);

    }

}

const v34 = new Worker(f7, { type: "function" });

v34.getMessage();