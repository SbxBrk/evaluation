
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3) {

    return "DTr7";

}

const v7 = new Worker(f1, { type: "function" });

function f8() {

    for (let v9 = 0; v9 < 5; v9++) {

        function f10(a11, a12) {

            a12.terminateAndWait();

            return f8;

        }

        f10("DTr7", v7);

    }

}

f8();

f8();

%OptimizeMaglevOnNextCall(f8);

f8();