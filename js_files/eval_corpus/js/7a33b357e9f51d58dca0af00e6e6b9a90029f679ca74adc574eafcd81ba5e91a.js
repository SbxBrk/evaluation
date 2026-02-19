
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    const v4 = /(((\xed\xa0\x80))\x02ab|c[da[a]]+)/dvgiy;

    v4.exec();

    return v4;

}

const v9 = new Worker(f0, { type: "function" });

v9.getMessage();