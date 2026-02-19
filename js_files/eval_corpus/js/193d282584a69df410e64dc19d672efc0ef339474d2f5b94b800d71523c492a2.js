
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = `

    function f2(a3, a4, a5) {

        let v6 = "ius";

        v6 < v6;

        let v8 = [-3.0,0.3502022582451323,-4.0,992175.4466351527,0.7687161343105167,-7.372569994031326];

        function f9() {

            v8--;

            const v12 = Symbol.toPrimitive;

            const v20 = {

                m(a14, a15, a16) {

                    function f17() {

                        return v12;

                    }

                    function f18(a19) {

                        return f2;

                    }

                    Object.defineProperty(v12, "g", { enumerable: true, get: f17, set: f18 });

                    return f2;

                },

            };

            return f9;

        }

        class C21 {

            static {

            }

        }

        v6 = v8;

        /h\ud808\udf45*/mdy;

        ("ZfQ").substr(f2, C21, C21, a3, a4);

        function f26(a27, a28, a29) {

            const v31 = Math.abs();

            -v31;

            const v33 = Math.log10(v31);

            function f34(a35, a36, a37) {

                function f38(a39, a40, a41) {

                    a40.toString();

                    a40();

                }

                f38(a27, v33, a37);

                return f26;

            }

            let v45;

            try { v45 = f34(); } catch (e) {}

            return v45;

        }

        f26();

        f26();

        const t45 = Float32Array.subarray;

        t45(f2);

        532 ?? 532;

        class C52 {

        }

        const v54 = Int16Array();

        for (let i56 = 0, i57 = v54;

            (() => {

                i57[1242] = i57;

                return i56;

            })();

            ) {

        }

        function F62(a64) {

            if (!new.target) { throw 'must be called with new'; }

        }

        const v65 = new Float32Array();

        return v65;

    }

    const v69 = new Worker(f2, { type: "function" });

    v69.getMessage();

`;

eval(v1);