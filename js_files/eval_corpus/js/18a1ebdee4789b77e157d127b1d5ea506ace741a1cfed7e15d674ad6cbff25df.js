
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
new Float64Array(0);

new Float64Array();

new BigUint64Array(255);

function f11(a12, a13, a14) {

    class C15 {

    }

    const v16 = C15.constructor;

    function f17(a18) {

        JSON.stringify(240);

        function f23(a24, a25) {

            const v27 = {};

        }

        const v29 = Symbol.iterator;

        WeakSet[v29] = f23;

        new Float32Array(7);

        255 >>> 255;

        let v37 = 1073741824;

        v37--;

        const v41 = new Set();

        function f42() {

            const v44 = new BigUint64Array();

            !v44;

            -44937n ^ -44937n;

            v41.delete();

            function f49() {

                const v50 = [-9223372036854775808,-4];

                function f51(a52) {

                    Math.acos(Math);

                    let v55;

                    try { v55 = Math.tanh(); } catch (e) {}

                    v55--;

                    const v58 = Math.expm1(-1024);

                    v58 === v58;

                    return v50;

                }

                %OptimizeFunctionOnNextCall(f51);

                f51();

                return f49;

            }

            let [v61] = v41;

            const v66 = {

                maxByteLength: 0,

                ...C15,

                __proto__: 1000,

                f: v61,

                get a() {

                },

                p(a64) {

                    super.d ||= a64;

                    return f49;

                },

                [v29]() {

                },

            };

            v66.e = v66;

            try { v66.p(f42, v37); } catch (e) {}

            v66["p"]("p", "p");

            class C70 {

            }

            return f42;

        }

        const v71 = f42();

        const v72 = /\u{12345}\u{23456}/dvi;

        %OptimizeFunctionOnNextCall(v71);

        v71();

        class C74 extends Set {

            [v72] = v72;

        }

        function f75(a76) {

        }

        a14 <<= v16;

    }

    const v79 = [2];

    new Worker(f17, { arguments: v79, type: "function" });

    try { v16.call(v16); } catch (e) {}

}

f11(f11);