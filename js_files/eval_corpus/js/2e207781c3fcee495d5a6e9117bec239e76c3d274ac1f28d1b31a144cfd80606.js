
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    const v4 = `

        ("toSorted").match(257);

        ("boolean").localeCompare("boolean");

        function f10() {

            Array(17601);

            return f10;

        }

        let v14 = 5.0;

        v14++;

        class C16 extends f10 {

            constructor(a18) {

                eval = [5.0,-2.2250738585072014e-308];

            }

        }

    `;

    eval(v4);

    return f0;

}

const v25 = { type: "function" };

const v26 = new Worker(f0, v25);

v26.getMessage(v25, "function");