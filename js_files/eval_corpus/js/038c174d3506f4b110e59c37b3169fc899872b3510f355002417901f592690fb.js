
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3) {

    function f4(a5) {

        const v7 = (1985).constructor;

        function F8() {

            if (!new.target) { throw 'must be called with new'; }

            Object.defineProperty(576, 536870888, { get: f1, set: f4 });

            delete v7?.[9];

        }

        F8();

        return 576;

    }

    return a2;

}

new Worker(f1, { type: "function" });