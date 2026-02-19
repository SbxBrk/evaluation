
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v25 = {

    toString(a1, a2, a3, a4) {

        let v5;

        try { v5 = this.toString(a2, a2, this, a1, a4); } catch (e) {}

        function f6(a7, a8, a9, a10) {

            with (/\11/msgiy) {

                function F13() {

                    if (!new.target) { throw 'must be called with new'; }

                    function F15(a17, a18, a19) {

                        if (!new.target) { throw 'must be called with new'; }

                    }

                    F15(undefined);

                }

            }

            ({ ...this }).testRunner.quit();

            return v5;

        }

        return f6(this, a1, f6, a3);

    },

};

v25.toString(v25, v25, v25, v25);