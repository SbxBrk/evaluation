
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    function f4() {

        const v5 = [NaN,0.7158229625877318,Infinity,-714130.8683171929,3.0,89.88312061607235,1000000000000.0,Infinity];

        function F6() {

            if (!new.target) { throw 'must be called with new'; }

        }

        const v8 = /05[\xf0\x9f\x92\xa9-\xf4\x8f\xbf\xbf](?<!a)a\s+/ug;

        const v12 = {

            get g() {

                3 || 3;

                return v8;

            },

            d: v5,

        };

    }

    ("p").search(f4);

}

const v18 = new Worker(f0, { type: "function" });

v18.getMessage();