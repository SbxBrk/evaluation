
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    for (let v4 = 0; v4 < 5; v4++) {

        function F5(a7) {

            if (!new.target) { throw 'must be called with new'; }

        }

        F5 instanceof F5;

        class C10 extends Date {

        }

    }

    return a1;

}

const v14 = new Worker(f0, { type: "function" });

v14.getMessage();