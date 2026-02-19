
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {

    return a1;

}

function f4(a5, a6) {

    const v7 = `

        /ab\b\d\bcd/mvsgi;

        function f9(a10, a11) {

            const v13 = ({}).$_;

            eval();

            try { v13.lastIndexOf(); } catch (e) {}

            function F17(a19, a20, a21) {

                if (!new.target) { throw 'must be called with new'; }

            }

            return f0;

        }

        f9();

    `;

    eval(v7);

    return a5;

}

new Worker(f4, { type: "function" });

new Worker(f0, { type: "function" });