
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = "replace";

function f1(a2, a3, a4) {

    let v5 = [0.5450685014830536,1.4902767006032196,737.8752279463392,0.7109468005872481,404.14376245192443,616956.4494923316,-7.779065128671167,-1000000000.0];

    class C6 {

        static p(a8, a9) {

            ({"E":v0,"b":v5,"f":v0,} = Math);

        }

    }

    const v11 = [v0,v0,v0,v0,v0];

    function f12() {

        const v15 = {

            f: f12,

            valueOf() {

                const t0 = "dNd";

                t0[2699094064] -= v11;

                return "dNd";

            },

        };

        return v15;

    }

    return C6;

}

new Worker(f1, { type: "function" });