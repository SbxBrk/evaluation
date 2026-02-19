
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {

    const v1 = f0.toLocaleString(f0, f0, f0, f0);

    const v2 = /(?:a+)*(?<a>.)*/ug;

    v2.$1 = v2;

    const v3 = /xyz{1,}^xxx$/vgy;

    function f4() {

        return v1;

    }

    Object.defineProperty(v3, "toString", { enumerable: true, value: f4 });

    v1.replace(v2, v3);

    return f0;

}

f0();