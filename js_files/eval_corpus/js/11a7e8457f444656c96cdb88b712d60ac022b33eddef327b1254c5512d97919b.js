
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [2.0];

const v1 = [-9.380802907107774e+307,424.29614713668434,-Infinity,4.785789236354012e+307,1000000000.0,5.0,-934.1361464178033,0.0];

function f8(a9, a10) {

    function f11(a12) {

        try { a12(-9007199254740991, "bigint", v1, a9, Set); } catch (e) {}

        try {

            f8(-9007199254740991, -9.469366815934794e+307);

        } catch(e17) {

        }

        const v18 = new Uint16Array(1985);

        v18.constructor;

        try {

            f11(0.8568947868072455);

        } catch(e21) {

        }

        function F22() {

            if (!new.target) { throw 'must be called with new'; }

            this.b = -9007199254740992;

            this.e = -9007199254740992;

        }

        const v25 = F22();

        function F26(a28) {

            if (!new.target) { throw 'must be called with new'; }

            this.h = v25;

        }

        return a10;

    }

    for (let [v29] of v0) {

    }

    return -9.469366815934794e+307;

}

new Worker(f8, { type: "function" });