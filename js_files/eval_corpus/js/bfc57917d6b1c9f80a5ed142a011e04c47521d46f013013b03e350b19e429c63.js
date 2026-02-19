
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [Infinity,-587.3738621870007,1000.0,-5.0,-1000000000000.0,7.3854523072275455,0.0];

function f1(a2, a3, a4) {

    async function f5(a6, a7) {

        await using v8 = a7;

        return f5;

    }

    f5(f1, a2);

    return a2;

}

const v12 = { type: "function" };

v12.arguments = v0;

const v13 = new Worker(f1, v12);

v13.getMessage(f1, v0, v12, v0, "function");