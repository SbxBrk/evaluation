
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {

    const v13 = {

        d: "Qy",

        ..."Qy",

        [0.3523583302332207](a4, a5) {

            536870912 > -1422665183n;

            super.d;

            Object.defineProperty(this, 268435439, { writable: true, enumerable: true, set: f0 });

            super[this] = 0.3523583302332207;

            ~"Qy";

            9223372036854775807 | "Qy";

        },

    };

    return f0;

}

new Worker(f0, { type: "function" });