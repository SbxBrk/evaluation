
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [];

function f1() {

    function f2(a3, a4) {

        return v0;

    }

    return f2;

}

Object.defineProperty(v0, Symbol.dispose, { enumerable: true, get: f1 });

const t8 = constructor(v0).AsyncDisposableStack;

const v10 = new t8();

v10.use(v0);

v10.disposeAsync(f1, constructor, Symbol, f1, v0);