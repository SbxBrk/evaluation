
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {

    let v5 = 1096533692n;

    function f6() {

        const v7 = [4,-61572,9,1957989437,1073741824,128,-2];

        v7[6] = v7;

        v5 ^= v5;

        const t6 = "XhRxJ";

        t6.__proto__ = "XhRxJ";

        for (let v8 = 0; v8 < 5; v8++) {

            const v9 = v7.constructor;

            class C10 extends v9 {

                static [v8];

            }

            function f11(a12) {

                return v7;

            }

            class C13 extends f11 {

                [v9] = v9;

            }

            Uint32Array = v7;

            v7 / v7;

            v8 * v8;

        }

    }

    f6();

    return f1;

}

const v21 = new Worker(f1, { type: "function" });

v21.getMessage(v21, "function");