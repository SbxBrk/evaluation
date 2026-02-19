
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v19 = {

    toString(a1, a2, a3, a4) {

        let v5;

        try { v5 = this.toString(a4, a3, a1, a2, a4); } catch (e) {}

        function f6(a7, a8, a9, a10) {

            const v11 = `

                --a7;

            `;

            eval(v11);

            ({ ...this }).testRunner.quit();

            return v5;

        }

        return f6();

    },

};

v19.toString(v19);