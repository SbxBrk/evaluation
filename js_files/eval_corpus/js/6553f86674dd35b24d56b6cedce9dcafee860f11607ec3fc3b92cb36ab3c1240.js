
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {

    const v2 = f1.toLocaleString(f1, f1);

    const v3 = /(?:a+)*(?<a>.)*/ug;

    Int8Array.$1 = v3;

    const v4 = /xyz{1,}^xxx$/vgy;

    function f5() {

        return v2;

    }

    Object.defineProperty(v4, "toString", { enumerable: true, value: f5 });

    return v2.replace(v3, v4);

}

f1();