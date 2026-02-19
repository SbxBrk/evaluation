
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3, a4, a5) {

    function f6() {

        [NaN,0.7158229625877318,Infinity,-714130.8683171929,3.0,89.88312061607235,1000000000000.0,Infinity];

        function F8() {

            if (!new.target) { throw 'must be called with new'; }

            this.d;

            const t5 = 10;

            const v11 = delete t5[-2];

            function f12() {

                return v11;

            }

        }

        const v13 = /05[\xf0\x9f\x92\xa9-\xf4\x8f\xbf\xbf](?<!a)a\s+/ug;

        const v17 = {

            get g() {

                3 || 3;

                return v13;

            },

        };

        return undefined;

    }

    ("p").search(f6);

    return f2;

}

const v23 = new Worker(f2, { type: "function" });

v23.getMessage();