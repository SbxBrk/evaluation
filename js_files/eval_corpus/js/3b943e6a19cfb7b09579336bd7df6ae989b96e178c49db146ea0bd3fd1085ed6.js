
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    function f4() {

        [[-12338,1024,-1,13146]];

        for (let v7 = 0; v7 < 5; v7++) {

        }

        return a2;

    }

    f4();

    f4();

    return a1;

}

const v13 = new Worker(f0, { type: "function" });

v13.getMessage(Worker);