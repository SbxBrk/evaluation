
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {

    const v2 = new Float32Array();

    const t2 = d8.test.FastCAPI;

    const v6 = new t2();

    v6.add_all_int32_typed_array(v2);

    return f0;

}

const v8 = f0.prototype;

v8.constructor(v8);