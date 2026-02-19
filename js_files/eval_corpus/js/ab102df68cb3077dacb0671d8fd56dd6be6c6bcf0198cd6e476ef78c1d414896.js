
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = [-2.0,1.0,718398.5247339816,-0.0,2.0,197338.59315760224,1000000000.0];

class C4 {

}

class C5 extends C4 {

}

function f6(a7, a8) {

    const v10 = ([257,-536870912,-4,-13,2147483647,-14,24200]).toLocaleString();

    try { ("b").localeCompare("padEnd", v10); } catch (e) {}

    a7 ?? a7;

    const v15 = %WasmArray();

    ("function").__proto__;

    const v18 = {

        type: "sfbVj",

        get b() {

        },

        value: -1500104204,

        d: v3,

        e: C5,

    };

    const t19 = v18?.e;

    const v20 = new t19();

    ("valueOf").anchor().search();

    function f27(a28, a29, a30) {

        const v31 = {

            3947: a28,

            [1467691842n]: a28,

            68: a29,

            256: -65536n,

            [a28]: "exec",

        };

    }

    f27(1467691842n);

    f27(-65536n);

    const v34 = v20?.constructor;

    Array(12);

    class C38 {

        static n(a40) {

        }

    }

    [-23800,C38];

    try { new v34(); } catch (e) {}

    const v45 = (v18 ?? v18)?.e;

    try { new v45(); } catch (e) {}

    return v18;

}

gc();

f6(gc, "sfbVj");

f6();

%OptimizeMaglevOnNextCall(f6);

f6();