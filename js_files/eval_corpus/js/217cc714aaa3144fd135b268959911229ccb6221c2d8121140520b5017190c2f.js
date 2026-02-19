
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F1(a3, a4, a5, a6) {

    if (!new.target) { throw 'must be called with new'; }

    function f7() {

        const v9 = this.createExternalizableTwoByteString("63515");

        const v13 = {

            [v9](a11, a12) {

            },

        };

        return a6;

    }

    f7();

}

new F1();