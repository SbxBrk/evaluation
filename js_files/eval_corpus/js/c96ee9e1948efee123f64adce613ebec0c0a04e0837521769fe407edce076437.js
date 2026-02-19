
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0(a2, a3) {

    if (!new.target) { throw 'must be called with new'; }

    function f6() {

        function f8(a9) {

        }

        this.onmessage = f8;

        for (let v10 = 0; v10 < 50; v10++) {

            Date("4xCqK");

        }

    }

    const v14 = [];

    new Worker(f6, { arguments: v14, type: "function" });

}

new F0(F0, F0);

new F0();

new F0();