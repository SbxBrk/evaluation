
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {

    const v2 = f1.toLocaleString(f1);

    const v3 = /(?:a+)*(?<a>.)*/ug;

    ("2147483648").replace(/a||bcydxyz{1,32}?/uiy, Array);

    v2.replace(v3);

    return v2;

}

f1();