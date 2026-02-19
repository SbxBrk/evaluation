
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v20 = {

    toString(a3, a4, a5, a6) {

        function f7(a8, a9, a10, a11) {

            try { a10.toString(); } catch (e) {}

            ("number").replace(/\P{Any}?/dvsgi, /xyz{1,}^xxx$/vgy);

            ({ ...this }).testRunner.quit();

            return Int16Array;

        }

        f7(Int16Array, Int16Array, this);

        return Int16Array;

    },

};

v20.toString(v20, Int16Array);