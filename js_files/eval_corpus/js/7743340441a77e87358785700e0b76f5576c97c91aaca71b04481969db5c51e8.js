
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = new BigInt64Array(1790);
FuzzerInjectionPoint(2);
new Uint16Array(1790, ...[512,-51089,2147483648,1877933799], "undefined", ...v4);
FuzzerInjectionPoint(3);
for (const v7 of v4) {
FuzzerInjectionPoint(4);
    const v8 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(5);
    for (let v9 = 0; v9 < 5; v9++) {
FuzzerInjectionPoint(6);
        !v8;
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);