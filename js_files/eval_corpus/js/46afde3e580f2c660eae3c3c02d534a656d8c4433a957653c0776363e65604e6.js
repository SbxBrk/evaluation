
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {

    let v4 = "e";

    class C6 extends Uint8ClampedArray {

        constructor(a8, a9) {

            super();

            function f10() {

                v4 = "o";

            }

            f10();

        }

    }

    function F12(a14, a15, a16) {

        if (!new.target) { throw 'must be called with new'; }

    }

    F12();

}

new Worker(f0, { type: "function" });