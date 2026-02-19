
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v22 = {

    toString(a1, a2, a3, a4) {

        let v5;

        try { v5 = this.toString(); } catch (e) {}

        function f6(a7, a8, a9, a10) {

            const v11 = /[r(?:ab)|cde]/ug;

            function f13(a14, a15, a16) {

                return f13;

            }

            ("gZGb").replace(v11, f13);

            const v19 = ({ ...this }).testRunner;

            v19.quit(v5, f6, this, v19);

            return a3;

        }

        f6(f6, a1, f6, a1);

        return v5;

    },

};

v22.toString();