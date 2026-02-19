
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
new Int8Array(245);

async function f7(a8, a9, a10) {

    let v11 = 0;

    while ((() => {

            const v13 = v11 < 30271;

            const v15 = {

                valueOf() {

                    return v13;

                },

            };

            return v13;

        })()) {

        v11++;

    }

    a8 ?? a8;

    a9 ?? a9;

    const v19 = await Set;

    const v20 = { e: a9 };

    const v21 = v20?.__lookupGetter__;

    try { new v21(v19); } catch (e) {}

    try { new Symbol(); } catch (e) {}

    const v25 = Symbol.asyncDispose;

    const v28 = {

        value: v20,

        [v25]() {

            this.value;

            return this;

        },

    };

    await using v29 = v28;

    let v30;

    try { v30 = v19.call(); } catch (e) {}

    function f32() {

        for (let v33 = 0; v33 < 5; v33++) {

            1003269198 >>> v33;

        }

        return 1003269198;

    }

    f32();

    f32();

    %OptimizeMaglevOnNextCall(f32);

    f32();

    v30 ?? v30;

    return Set;

}

f7();

new Int16Array(7);

new Int16Array(8);

function f46() {

    const v47 = [4,-61572,9,1957989437,1073741824,128,-2];

    return v47;

    const v50 = new Int32Array();

    function f51(a52) {

        class C54 {

            static n(a56, a57) {

                "-5" instanceof a56;

            }

        }

        try { C54.n(v50); } catch (e) {}

        return C54;

    }

    try { Int16Array.at(Int16Array, Int16Array, v47, f46, f46); } catch (e) {}

    for (let v61 = 0; v61 < 5; v61++) {

        v47[v61];

    }

    return v47;

}

function f63() {

    const v66 = !([536870912,4])[1];

    v66 || v66;

    return f63;

}

function f68(a69, a70) {

    const v72 = {};

    gc(f46);

    return v72;

}

const v77 = new BigUint64Array(459);

Array.from(v77);

Symbol.toPrimitive;

([-150175.65700318338,41357.99614778522,-7.925147192383583e+307,-1e-15,-310.002061066736,-1.0753367136516623,1.0]).fill.call(4294967296);

Array(65537);

("boolean").length;

f46();