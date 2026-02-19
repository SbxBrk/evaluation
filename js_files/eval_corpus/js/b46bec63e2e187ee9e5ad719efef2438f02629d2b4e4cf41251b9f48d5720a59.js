
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    function f4() {

        const v6 = new a1(2338);

        v6.buffer;

        function f8() {

            function f9() {

                const v10 = /(ab)/dvs;

                v10.b = v10;

                const v11 = typeof f9;

                function f12() {

                    return f12;

                }

                const v13 = f12.constructor(f8);

                v13 ?? v13;

                return v11;

            }

            %OptimizeMaglevOnNextCall(f9);

            return f9();

        }

    }

    return ("p").search(f4);

}

const v21 = new Worker(f0, { type: "function" });

v21.getMessage(Worker, "function", v21, v21, v21);