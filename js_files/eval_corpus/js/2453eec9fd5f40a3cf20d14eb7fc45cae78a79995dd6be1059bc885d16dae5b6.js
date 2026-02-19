
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {

    if (!new.target) { throw 'must be called with new'; }

    const v4 = new Int8Array(10);

    for (const v5 in v4) {

        const v7 = new WeakMap();

        function f8() {

            v7["set"](("set").match());

            return F0;

        }

        f8();

        f8();

        f8();

        f8();

    }

}

new F0();