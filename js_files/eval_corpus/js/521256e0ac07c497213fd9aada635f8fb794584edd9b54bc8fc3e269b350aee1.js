
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v16 = {

    toString(a1, a2, a3, a4) {

        try { this.toString(a2, a2, this, a1, a4); } catch (e) {}

        function f6(a7, a8, a9, a10) {

            /\11[\c~]?/msgiy;

            ({ ...this }).testRunner.quit();

        }

        f6();

        return a3;

    },

};

v16.toString(v16, v16);