
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {

    return f0;

}

const v1 = f0();

const v2 = f0();

function f6() {

    const v34 = {

        p(a8, a9) {

            const v10 = a8?.__lookupGetter__;

            try { v10(v1, v1, v1); } catch (e) {}

            function F12(a14, a15) {

                if (!new.target) { throw 'must be called with new'; }

            }

            function f16(a17) {

                return `4294967295${647512162n}1073741824`;

            }

            F12[Symbol.toPrimitive] = f16;

            const v23 = new BigInt64Array();

            v23.fill(F12);

            let v25;

            try { v25 = a8.p(f6, a9); } catch (e) {}

            const v26 = v25 ?? v25;

            function f27() {

                return v26;

            }

            function f28() {

                function f29(a30) {

                    new f27();

                    return f29;

                }

                f29();

                return a9;

            }

            f28();

            return this;

        },

    };

    try { v34.p(v1, f0); } catch (e) {}

    const v36 = v34.p(v34, v34);

    const v37 = v36?.__defineGetter__;

    try { new v37(v1, v36); } catch (e) {}

    const v39 = v36.p(v36);

    const v40 = v39?.p;

    try { new v40(v2, "b"); } catch (e) {}

    const v43 = 1073741823 != 1073741823;

    v43 || v43;

    v43 && v43;

    for (const v47 of "execution") {

        let v49;

        try { v49 = gc.toString(); } catch (e) {}

        v49[10] = v49;

        try { ("async").indexOf(v43); } catch (e) {}

        const v52 = { execution: "async" };

        const v53 = v52.execution;

        try { v53.fontcolor(1073741823); } catch (e) {}

        try { v53.bold(); } catch (e) {}

        gc(v52);

        class C57 {

        }

        let v58 = -1.7976931348623157e+308;

        const v59 = v58--;

        v59 * v59;

        const v62 = new Uint16Array();

        v62[352] = v62;

        const v64 = null ?? null;

        v64 ?? v64;

        class C66 extends null {

        }

        const v83 = {

            toString(a68, a69, a70, a71) {

                a68.p(a71, v39);

                function f73(a74, a75, a76, a77) {

                    a74.p(a74);

                    const v80 = ({ ...this }).testRunner;

                    return v80.quit("execution", v80, v52, v47);

                }

                f73(a68, v58);

            },

        };

        v83.toString(v34, "symbol", 1058, v34);

    }

}

f6();