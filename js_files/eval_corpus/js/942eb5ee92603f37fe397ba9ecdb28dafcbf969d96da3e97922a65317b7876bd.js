
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    /[^foo|(bar|baz)|quux3]/musi.exec(a2);

    return a1;

}

const v8 = { type: "function" };

const v9 = new Worker(f0, v8);

v9.getMessage(v8);