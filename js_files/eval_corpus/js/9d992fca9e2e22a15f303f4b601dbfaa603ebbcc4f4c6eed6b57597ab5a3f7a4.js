
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {

    const v10 = {

        valueOf(a5, a6) {

            super[-38131] = this;

            f0 += f0;

            const v8 = new WeakMap();

            v8 >> -2.0;

            return -38131;

        },

        ...-2.0,

        __proto__: 0.0,

    };

    return v10;

}

new Worker(f0, { type: "function" });