
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2() {

    f2.toLocaleString("multiline").replace(/(?:a+)*(?<a>.)*/ug, ("2147483648").replace(/a||bcydxyz{1,32}?/uiy, Array, "multiline"));

}

f2();