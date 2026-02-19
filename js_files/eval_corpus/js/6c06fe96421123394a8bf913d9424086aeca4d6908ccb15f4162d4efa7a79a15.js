
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Uint16Array(4);

function f3(a4, a5, a6) {

    return a6;

}

const v25 = {

    toString(a8, a9, a10, a11) {

        try { this.toString(); } catch (e) {}

        function f13(a14, a15, a16, a17) {

            for (const v18 of v2) {

                f3(this, v2, v18);

            }

            /[d\011(?:foo)]/dsgiy;

            ({ ...this }).testRunner.quit();

        }

        f13();

        return a11;

    },

};

v25.toString();