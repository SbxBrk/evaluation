
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
/[d(x)(x)(x)\22xyz{1,}I*]/msi;

function F1(a3, a4, a5, a6) {

    if (!new.target) { throw 'must be called with new'; }

}

new F1();

[];

function f12(a13, a14, a15) {

    class C17 {

    }

    const v18 = new C17();

    let v21;

    try { v21 = BigInt64Array(); } catch (e) {}

    const v22 = [];

    function f23() {

        const v26 = {

            a: v21,

            ...v18,

            valueOf() {

                const t0 = "dNd";

                t0[2699094064] -= v22;

            },

        };

        v26.valueOf(v26, v26, 64);

    }

    try { f23.__defineSetter__(); } catch (e) {}

    for (let v29 = 0; v29 < 100; v29++) {

        f23();

    }

}

const v34 = new Worker(f12, { type: "function" });

v34.getMessage();