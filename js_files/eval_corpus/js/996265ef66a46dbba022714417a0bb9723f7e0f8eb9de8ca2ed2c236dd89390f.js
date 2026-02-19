
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Int8Array();

function f2(a3, a4) {

    return a4;

}

const v7 = { type: "function" };

const v8 = new Worker(f2, v7);

const v9 = v8.terminate;

try { v9(); } catch (e) {}

function f13(a14) {

    return f2;

}

function f15(a16, a17) {

    a17 ^ a17;

    const v20 = constructor(v7);

    const v21 = v20.AsyncDisposableStack;

    const v22 = new v21(v20, v21);

    v22.disposeAsync();

    try { v22.use(); } catch (e) {}

    for (let v25 = 0; v25 < 5; v25++) {

        const v27 = "p" + v25;

        for (let i = 0; i < 5; i++) {

            v1[10] = a17;

        }

        v27.trimLeft();

    }

    return f15;

}

f15(255, 255);

f15(f13, 255);

%OptimizeFunctionOnNextCall(f15);

f15(Int8Array, v1);