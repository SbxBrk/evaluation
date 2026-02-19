
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    function f4() {

        try { Math(); } catch (e) {}

        Array();

        function f9(a10) {

            return a2;

        }

        Worker(f9);

        Uint16Array(2338);

        function F16() {

            if (!new.target) { throw 'must be called with new'; }

        }

        function f19() {

            Date(Date);

            class C21 {

            }

            Object.defineProperty(C21, "constructor", { writable: true, configurable: true, value: Date });

            function f22(a23, a24, a25) {

                return f9;

            }

            /a(?:b)xa\ud808\udf45*/musy;

            return f4;

        }

        return F16;

    }

    return ("p").search(f4);

}

const v31 = { type: "function" };

const v32 = new Worker(f0, v31);

v32.getMessage(f0, v31);