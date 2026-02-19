
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v20 = {

    toString(a1, a2, a3, a4) {

        try { this.toString(); } catch (e) {}

        function f6(a7, a8, a9, a10) {

            const v11 = `

                let v12 = -9223372036854775807;

                --v12;

            `;

            eval(v11);

            ({ ...this }).testRunner.quit();

            return v11;

        }

        return f6();

    },

};

v20.toString();