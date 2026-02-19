
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
-61;
FuzzerInjectionPoint(2);
new Int32Array();
FuzzerInjectionPoint(3);
const v8 = new BigInt64Array(1790);
FuzzerInjectionPoint(4);
new Uint16Array(1790, ...[512,-51089,2147483648,1877933799], "undefined", ...v8, ..."toTimeString");
FuzzerInjectionPoint(5);
for (const v12 in "toTimeString") {
FuzzerInjectionPoint(6);
    for (const v13 of v8) {
FuzzerInjectionPoint(7);
        v13 | v13;
FuzzerInjectionPoint(8);
        Reflect.__proto__;
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);