
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F1() {

    if (!new.target) { throw 'must be called with new'; }

    function f3(a4, a5) {

        function f7(a8) {

            undefined !== this ? undefined : this;

        }

        this.onmessage = f7;

    }

    new Worker(f3, { type: "function" });

}

new F1();

new F1();

new F1();