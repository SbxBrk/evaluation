
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = {};

const t1 = constructor(v1, constructor, constructor).DisposableStack;

const v5 = new t1();

let v6;

try { v6 = v5.use(536870888); } catch (e) {}

function f7(a8, a9) {

    const v11 = Math.round(v1);

    v11 + v11;

    return v1;

}

const v13 = f7(v6, f7);

const v14 = f7(v13, v13);

%OptimizeMaglevOnNextCall(f7);

f7(v13, v14);