
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {

}

const v2 = f0();

function f3(a4, a5, a6) {

    function f7() {

        [NaN,0.7158229625877318,Infinity,-714130.8683171929,3.0,89.88312061607235,1000000000000.0,Infinity];

        function F9() {

            if (!new.target) { throw 'must be called with new'; }

        }

        const v11 = /05[\xf0\x9f\x92\xa9-\xf4\x8f\xbf\xbf](?<!a)a\s+/ug;

        const v15 = {

            get g() {

                3 || 3;

                return v11;

            },

        };

        return v2;

    }

    ("p").search(f7);

}

const v21 = new Worker(f3, { type: "function" });

v21.getMessage();