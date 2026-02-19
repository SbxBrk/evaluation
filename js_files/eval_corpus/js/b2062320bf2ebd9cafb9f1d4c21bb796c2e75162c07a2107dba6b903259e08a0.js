
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v31 = {

    o(a1, a2, a3, a4) {

        function f6(a7, a8) {

            function F9(a11, a12, a13) {

                if (!new.target) { throw 'must be called with new'; }

                this.g = a11;

                eval("56829");

            }

            const v16 = new F9();

            const t7 = v16.constructor;

            const v18 = new t7(F9);

            const v19 = v18.g;

            new v19();

            return v19;

        }

        new Worker(f6, { type: "function" });

        function f25(a26, a27) {

            return a3;

        }

        new Worker(f25, { type: "function" });

        return "function";

    },

};

v31.o(v31);