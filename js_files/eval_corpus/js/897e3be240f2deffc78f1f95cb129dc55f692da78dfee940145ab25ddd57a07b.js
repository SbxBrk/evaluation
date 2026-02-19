
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    function f4() {

        [NaN,0.7158229625877318,Infinity,-714130.8683171929,3.0,89.88312061607235,1000000000000.0,Infinity];

        function F6() {

            if (!new.target) { throw 'must be called with new'; }

        }

        /05[\xf0\x9f\x92\xa9-\xf4\x8f\xbf\xbf](?<!a)a\s+/ug;

        const v12 = {

            get g() {

                return 3 || 3;

            },

        };

        return f0;

    }

    for (let v13 = 0; v13 < 5; v13++) {

        ("p").search(f4);

    }

    return a2;

}

const v19 = new Worker(f0, { type: "function" });

v19.getMessage();