
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [0.42192757835758177,0.3195563544359089,-541.0538150030144];

function f3(a4, a5) {

    const v44 = {

        [v1](a7, a8) {

            while ((() => {

                    const t0 = "c";

                    t0[1824559342] = this;

                    return 0;

                })()) {

                function f10() {

                    return f3;

                }

                function f11() {

                    return f10;

                }

                function f18(a19, a20, a21) {

                    const v22 = ~a21;

                    try { a19(1172); } catch (e) {}

                    const v31 = {

                        b: a20,

                        ...Int8Array,

                        h: v22,

                        a: Float32Array,

                        p(a25, a26) {

                            return this;

                        },

                        f: 0,

                        [256]: a19,

                        __proto__: BigInt64Array,

                        set b(a28) {

                            super[a28] = this;

                        },

                        [9007199254740991](a30) {

                        },

                        10000: BigInt64Array,

                    };

                    let v32;

                    try { v32 = v31.includes(); } catch (e) {}

                    const v33 = v32 ?? v32;

                    const v34 = v33 ?? v33;

                    v34 ?? v34;

                    try {

                        let [...v37] = v1;

                    } catch(e38) {

                        f11();

                    }

                    let v42;

                    try { v42 = WeakMap.delete(Float32Array, a21, WeakMap, 0, BigInt64Array); } catch (e) {}

                    class C43 {

                        268435440 = v42;

                        static ["POSITIVE_INFINITY"] = "l9id";

                        static [WeakMap] = WeakMap;

                    }

                    return f11;

                }

            }

        },

    };

    function F45(a47) {

        if (!new.target) { throw 'must be called with new'; }

        function f48() {

            const v49 = [11,-46062,11,8402];

            for (let v50 = 0; v50 < 5; v50++) {

                const v51 = v49[v50];

                v51 * v51;

            }

            return v1;

        }

        %OptimizeMaglevOnNextCall(f48);

    }

    class C53 extends F45 {

    }

    return v44;

}

new Worker(f3, { type: "function" });