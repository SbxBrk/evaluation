
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = Math.acos(Math);

function f3(a4, a5, a6) {

    let v8 = this.Float16Array;

    const v9 = new v8();

    const v10 = v9[7];

    v9[4] = v2;

    (9)[v8];

    v8 = v10;

    return v9;

}

const v12 = f3();

f3();

%OptimizeFunctionOnNextCall(f3);

f3(v12, Math, v2);