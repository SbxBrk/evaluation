
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
Array.fromAsync(Array, Array).constructor.reject();

const v18 = {

    toString(a5, a6, a7, a8) {

        function f9(a10, a11, a12, a13) {

            return ({ ...this }).testRunner.quit();

        }

        f9(a7, Array, this, f9);

        return a5;

    },

};

v18.toString();