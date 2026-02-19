
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    /xyz{1,32}?(?<a>(?<b>(?<c>(?<d>.).).).)/udsi.exec(a2);

    return a3;

}

const v9 = new Worker(f0, { type: "function" });

v9.getMessage();