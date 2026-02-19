
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {

    function f5() {

        const v6 = [4,-61572,9,1957989437,1073741824,128,-2];

        for (let v7 = 0; v7 < 5; v7++) {

            const v11 = ("b")["substring"](-2147483648, -2147483648);

            function f12(a13, a14, a15) {

            }

            const v18 = [v11];

            const v19 = { arguments: v18, type: "function" };

            class C20 {

            }

            try {

            const t0 = "536870888";

            t0(C20, "536870888", "536870888");

            } catch (e) {}

            Math ? Math : 3923;

            new Worker(f12, v19);

            const v26 = {};

            v26.flushDenormals = v26;

            const v27 = v6.constructor;

            class C28 extends v27 {

                static [v7];

                f;

            }

            Math.log(52153);

            Symbol(f1);

            Symbol(v6);

            function f34(a35) {

                return v6;

            }

            class C36 extends f34 {

                [v27] = v27;

            }

            Uint32Array = Uint32Array;

            a4 / v6;

            v7 * v6;

        }

        return v6;

    }

    f5();

    return f1;

}

const v44 = new Worker(f1, { type: "function" });

v44.getMessage(v44, f1);