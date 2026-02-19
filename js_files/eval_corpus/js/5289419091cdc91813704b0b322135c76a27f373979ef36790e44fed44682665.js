
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {

    function f5() {

        const v6 = [4,-61572,9,1957989437,1073741824,128,-2];

        for (let v7 = 0; v7 < 5; v7++) {

            const v8 = v6.constructor;

            class C9 extends v8 {

                static [v7];

                f;

            }

            Math.log(52153);

            Symbol(v6);

            Symbol(v6);

            function f16(a17) {

                return v6;

            }

            class C18 extends f16 {

                constructor(a20, a21) {

                    let [v22,,v23] = 6;

                    const v24 = {};

                }

                [v8] = v8;

            }

            Uint32Array = Uint32Array;

            a4 / v6;

            v7 * v6;

        }

        return f5;

    }

    return f5();

}

const v32 = new Worker(f1, { type: "function" });

v32.getMessage();