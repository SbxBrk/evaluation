
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {

    return ("any").search(/xabc|def|ghi[\p{Script_Extensions=Mongolian}&&\p{Number}]+/mvsy);

}

const v10 = new Worker(f1, { type: "function" });

v10.getMessage();