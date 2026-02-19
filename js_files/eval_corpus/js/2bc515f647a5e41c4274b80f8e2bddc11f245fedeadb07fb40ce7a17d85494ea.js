
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}

function f1(a2, a3, a4) {

    function f5() {

        for (let v8 = 0; v8 < 5; v8++) {

            function F9(a11, a12) {

                if (!new.target) { throw 'must be called with new'; }

            }

            null !== F9;

        }

    }

    f5();

    f5();

}

new Worker(f1, { type: "function" });