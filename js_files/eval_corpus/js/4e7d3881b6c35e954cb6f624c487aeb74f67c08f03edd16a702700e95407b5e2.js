
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = `

    function f3(a4, a5, a6) {

        let v7 = "ius";

        const v8 = v7 < v7;

        let v9 = [-3.0,0.3502022582451323,-4.0,992175.4466351527,0.7687161343105167,-7.372569994031326];

        function f10() {

            v9--;

            const v13 = Symbol.toPrimitive;

            const v21 = {

                m(a15, a16, a17) {

                    function f18() {

                        return v13;

                    }

                    function f19(a20) {

                        return a20;

                    }

                    Object.defineProperty(v13, "g", { enumerable: true, get: f18, set: f19 });

                    return f3;

                },

            };

            return f10;

        }

        class C22 {

            static {

            }

        }

        v7 = v9;

        /h\ud808\udf45*/mdy;

        ("ZfQ").substr(v2, 532, "ZfQ");

        function f27(a28, a29, a30) {

            const v32 = Math.abs(undefined);

            -v32;

            Math.log10(v32);

            function f35(a36, a37, a38) {

                function f39(a40, a41, a42) {

                    a41.toString(v8);

                    a41();

                    return Math;

                }

                f39(f3, f35, f3);

                return f27;

            }

            let v46;

            try { v46 = f35(); } catch (e) {}

            return v46;

        }

        f27();

        f27();

        const t46 = Float32Array.subarray;

        t46();

        532 ?? 532;

        class C53 {

        }

        undefined.b;

        undefined.__proto__;

        "ZfQ" !== Int16Array;

        const v58 = a6();

        for (let i60 = 0, i61 = v58;

            (() => {

                i61[1242] = i61;

                return i60;

            })();

            ) {

        }

        function F66(a68) {

            if (!new.target) { throw 'must be called with new'; }

        }

        return f3;

    }

    const v72 = new Worker(f3, { type: "function" });

    v72.getMessage();

`;

eval(v2);