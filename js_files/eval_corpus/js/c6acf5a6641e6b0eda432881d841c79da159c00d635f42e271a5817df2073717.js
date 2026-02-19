
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {

    if (!new.target) { throw 'must be called with new'; }

    this.b = 4294967297;

    this.d = 4294967297;

}

const v3 = new F0();

function f7(a8, a9) {

    a8 += "string";

    return "13";

}

const v12 = ["13",v3];

const v14 = new Worker(f7, { arguments: v12, type: "function" });

function f15() {

    for (let v16 = 0; v16 < 5; v16++) {

        function f17(a18, a19) {

            Math.atan(382535.46047467925);

            a19 << -7;

            a19 ** a18;

            let v26 = a19++;

            return ++v26;

        }

        f17("DTr7", v14);

    }

    return v12;

}

f15();

f15();

%OptimizeMaglevOnNextCall(f15);

f15();