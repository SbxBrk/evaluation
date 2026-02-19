
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = /a./dy;

function f2(a3, a4) {

    const v6 = ([257,-536870912,-4,-13,2147483647,-14,24200]).toLocaleString();

    const v7 = v6.trimLeft();

    ("b").replace(v1, BigInt64Array);

    try { ("b").localeCompare("padEnd", v6); } catch (e) {}

    return v7;

}

const v12 = f2();

f2(v1, f2);

%OptimizeMaglevOnNextCall(f2);

f2(BigInt64Array, v12);