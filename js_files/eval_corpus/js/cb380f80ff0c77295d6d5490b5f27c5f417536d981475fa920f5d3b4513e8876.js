
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = `

    function f1(a2, a3, a4) {

        let v5 = "ius";

        v5 < v5;

        let v7 = [-3.0,0.3502022582451323,-4.0,992175.4466351527,0.7687161343105167,-7.372569994031326];

        function f8() {

            v7--;

            const v11 = Symbol.toPrimitive;

            const v19 = {

                m(a13, a14, a15) {

                    function f16() {

                        return v11;

                    }

                    function f17(a18) {

                        return f1;

                    }

                    Object.defineProperty(v11, "g", { enumerable: true, get: f16, set: f17 });

                    return f1;

                },

            };

            return f8;

        }

        class C20 {

            static {

            }

        }

        v5 = v7;

        /h\ud808\udf45*/mdy;

        const t26 = Float32Array.subarray;

        t26(true);

        532 ?? 532;

        class C29 {

        }

        function F30(a32) {

            if (!new.target) { throw 'must be called with new'; }

        }

        const v34 = new Float32Array(F30, ...4096, 4096);

        return v34;

    }

    new Worker(f1, { type: "function" });

`;

eval(v0);