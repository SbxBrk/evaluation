
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Uint8Array();

const v2 = v1.with;

function f3() {

    const v14 = {

        p(a5, a6) {

            function F7(a9, a10) {

                if (!new.target) { throw 'must be called with new'; }

            }

            function f11(a12) {

                return a6;

            }

            F7[Symbol] = f11;

            return v2;

        },

    };

    v14.p();

    for (const v17 of "execution") {

        const v18 = v17.localeCompare();

        const v20 = gc();

        const v21 = gc.split;

        const v24 = ({ execution: "async" }).execution;

        const v25 = v24.fontcolor(v24);

        const v26 = v25.constructor;

        const v44 = {

            toString(a28, a29, a30, a31) {

                try { this.toString(a29, a28, a29, v2); } catch (e) {}

                const v33 = a31?.constructor;

                v33();

                function f35(a36, a37, a38, a39) {

                    ({ ...this }).testRunner.quit();

                    return v18;

                }

                f35(a29, v33, v25, v17);

                return v21;

            },

        };

        v44.toString(v2, Uint8Array, v20, v26, v26);

    }

    return f3;

}

f3.g = f3;

f3();