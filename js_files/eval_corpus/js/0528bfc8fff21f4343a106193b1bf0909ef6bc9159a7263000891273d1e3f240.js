
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v16 = {

    toString(a1, a2, a3, a4) {

        try { this.toString(); } catch (e) {}

        function f6(a7, a8, a9, a10) {

            /{}[\00011]/dgi;

            ({ ...this }).testRunner.quit();

            return f6;

        }

        return f6(a3, f6, a3, this);

    },

};

v16.toString();