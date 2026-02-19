
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v5 = new BigInt64Array(1790);
FuzzerInjectionPoint(2);
new Uint16Array(1790, ...[512,-51089,2147483648,1877933799], "undefined", ...v5, ..."toTimeString");
FuzzerInjectionPoint(3);
for (const v9 in "toTimeString") {
FuzzerInjectionPoint(4);
    for (const v10 of v5) {
FuzzerInjectionPoint(5);
        Reflect.__proto__;
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);