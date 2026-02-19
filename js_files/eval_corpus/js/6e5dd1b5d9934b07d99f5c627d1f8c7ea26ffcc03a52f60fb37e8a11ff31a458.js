
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {

    const v3 = /[((\xed\xa0\x80))\x020lD[^1[\11]*]]/gi;

    const v4 = v3.toString(v3, f0, f0);

    v4.search(v4);

    return a1;

}

new Worker(f0, { type: "function" });

function f10(a11, a12) {

    return a11;

}

new Worker(f10, { type: "function" });