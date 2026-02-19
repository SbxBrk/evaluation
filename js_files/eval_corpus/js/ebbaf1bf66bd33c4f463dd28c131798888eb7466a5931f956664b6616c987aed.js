
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {

    let v2 = NaN;

    let v3 = 1000.0;

    const v29 = {

        __proto__: "valueOf",

        b: v2,

        e: f0,

        c: v3,

        h: "valueOf",

        n(a5) {

            class C6 {

                e = "valueOf";

                d;

                static 268435441;

                static 3;

                #h;

                [v3] = this;

            }

            new C6();

            new C6();

            const v9 = new C6();

            return v9;

        },

        get h() {

            let v10 = this;

            ({"a":v2,"d":v10,...v3} = v10);

            v2[3851436960] = v10;

            for (let i13 = 0, i14 = 10; i13 < i14; i13++, i14--) {

                const v25 = "valueOf";

            }

            for (let v26 = 0; v26 < 32; v26++) {

                v3["p" + v26] = v26;

            }

            return "valueOf";

        },

    };

    return v29;

}

const v30 = f0();

f0();

const v32 = f0();

const v38 = new BigUint64Array(127);

const v39 = v38?.constructor;

try { new v39(v32, v30, v38); } catch (e) {}

4096 >>> 4096;

new Uint16Array(4096);

function f47(a48, a49) {

    function f50(a51) {

        function f52(a53) {

            const v60 = {

                [Symbol]() {

                    const v59 = {

                        next() {

                            const v57 = {};

                            try {

                            } catch(e58) {

                            }

                        },

                    };

                },

            };

        }

    }

    const v64 = new Worker(f50, { type: "function" });

    try { v64.terminateAndWait(); } catch (e) {}

    return v64;

}

class C66 extends f47 {

}

try { new C66(); } catch (e) {}

new C66();