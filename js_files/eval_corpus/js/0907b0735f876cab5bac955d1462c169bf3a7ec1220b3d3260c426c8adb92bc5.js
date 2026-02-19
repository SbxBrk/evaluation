
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    const v4 = /(^xxx$[4zeU\p{General_Category=Decimal_Number}*])/msg;

    v4.exec(a3);

    return v4.exec();

}

const v10 = new Worker(f0, { type: "function" });

v10.getMessage();