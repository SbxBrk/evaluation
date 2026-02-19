
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    const v4 = /qh8h/vs;

    const v5 = /\1\2(a(?:\1(b\1\2))\2)\1a+(?<a>(?<b>(?<c>(?<d>.).).).)/dsgiy;

    v4.compile(v5);

    v4.exec();

    return v5;

}

const v11 = new Worker(f0, { type: "function" });

v11.getMessage();