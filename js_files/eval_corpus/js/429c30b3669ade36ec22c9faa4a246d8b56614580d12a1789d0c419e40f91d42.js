
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {

    if (!new.target) { throw 'must be called with new'; }

}

const v3 = [536870912,4];

const t3 = d8.test.FastCAPI;

const v7 = new t3();

try { v7.compare_pointers(v3, F0); } catch (e) {}

function f10(a11, a12) {

    const v13 = `

        function f14(a15, a16, a17) {

        }

        let v19 = undefined;

        for (let [i23, i24] = (() => {

                0 - 0;

                return [0, 10];

            })();

            (() => {

                const v25 = 14 < i24;

                for (const v27 in this) {

                }

                return v25;

            })();

            ) {

        }

        v19 = 14;

        new Worker(f14);

    `;

    eval(v13);

}

new Worker(f10, { type: "function" });