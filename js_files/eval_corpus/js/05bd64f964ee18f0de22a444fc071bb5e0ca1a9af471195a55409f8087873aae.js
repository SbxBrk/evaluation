
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = "bigint";

class C1 {

}

new C1();

/\P{Any}/vy;

function F7(a9) {

    if (!new.target) { throw 'must be called with new'; }

    const v11 = new Map();

    const v12 = [v11];

    class C13 extends Map {

        210 = v12;

        1073741824 = Map;

        static 1073741824;

        constructor(a15) {

            super();

            const v17 = new BigInt64Array();

            function f18(a19, a20) {

                v17["70021641"] <<= a9;

                const v23 = {};

            }

            const v26 = ["boolean",this];

            new Worker(f18, { arguments: v26, type: "function" });

        }

    }

    let v29 = "6";

    let v30 = "r";

    [v29,v0,v30,...Map] = v11;

    new C13();

    new C13();

}

new F7();

for (const v34 of "execution") {

    gc("async");

}

const v38 = {};