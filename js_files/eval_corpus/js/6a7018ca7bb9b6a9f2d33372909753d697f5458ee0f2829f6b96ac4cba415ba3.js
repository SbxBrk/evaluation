
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v24 = {

    toString(a1, a2, a3, a4) {

        try { this.toString(); } catch (e) {}

        function f6(a7, a8, a9, a10) {

            [-225867.51840773143,-383690.18876909756,0.0,-305.93887023942807,Infinity,-4.703174283849844e+307,-425064.2530632904,Infinity,-903.8478512334274];

            function f12(a13) {

                function f14(a15, a16) {

                    return f12;

                }

                const v18 = new Promise(f14);

                return v18;

            }

            f12();

            ({ ...this }).testRunner.quit();

            return f6;

        }

        f6();

        return a4;

    },

};

v24.toString();