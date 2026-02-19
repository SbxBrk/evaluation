
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = `

    function f1(a2, a3, a4) {

        function f5() {

            return a2;

        }

        ("In").concat(f5) / "In";

        /h\ud808\udf45*/mdy;

        return a2;

    }

    new Worker(f1, { type: "function" });

`;

eval(v0).getMessage();