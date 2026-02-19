
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {

    const v1 = f0.toLocaleString();

    const v2 = /((?<a>.)\k<a>Vv?)/ug;

    const v3 = v2.constructor;

    v3.$2 = v3;

    const v4 = /xyz{1,}^xxx$/vsgiy;

    function f5() {

        return v1;

    }

    Object.defineProperty(v4, "toString", { enumerable: true, value: f5 });

    v1.replace(v2, v4);

    return v3;

}

f0();