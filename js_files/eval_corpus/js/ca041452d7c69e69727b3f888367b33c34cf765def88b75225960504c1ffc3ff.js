
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {

    const v1 = f0.toLocaleString(f0, f0, f0, f0, f0);

    const v2 = /(?<a>(?<b>(?<c>(?<d>.).).).)/ug;

    function f3() {

        return f0;

    }

    v1.replace(v2, f3);

    return v2;

}

f0();