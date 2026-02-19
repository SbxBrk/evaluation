
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {

    ("any").search(/xabc|def|ghi[\p{Script_Extensions=Mongolian}&&\p{Number}]+/muiy);

    return a3;

}

const v10 = new Worker(f1, { type: "function" });

v10.getMessage(Worker, v10, Worker, Worker, v10);