
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Float64Array();

const v6 = `

    function f7(a8, a9, a10) {

        let v11 = "ius";

        const v12 = v11 < v11;

        let v13 = [-3.0,0.3502022582451323,-4.0,992175.4466351527,0.7687161343105167,-7.372569994031326];

        function f14() {

            v13--;

            const v17 = Symbol.toPrimitive;

            const v25 = {

                m(a19, a20, a21) {

                    function f22() {

                        return v17;

                    }

                    function f23(a24) {

                        return Int16Array;

                    }

                    Object.defineProperty(v17, "g", { enumerable: true, get: f22, set: f23 });

                    return f7;

                },

                g: a8,

                0: BigInt64Array,

                512: 397,

            };

            return a8;

        }

        class C26 {

            static {

            }

        }

        v11 = a8;

        /h\ud808\udf45*/mdy;

        for (const v29 of "function") {

        }

        v12 + v1;

        class C31 {

        }

        function F32(a34) {

            if (!new.target) { throw 'must be called with new'; }

        }

        return f7;

    }

    new Worker(f7, { type: "function" });

`;

eval(v6).getMessage();