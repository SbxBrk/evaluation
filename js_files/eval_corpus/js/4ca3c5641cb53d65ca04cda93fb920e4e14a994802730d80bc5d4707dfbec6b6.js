
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [9007199254740990,36726,-612707635,1073741824];
FuzzerInjectionPoint(2);
[-9223372036854775807];
FuzzerInjectionPoint(3);
const v2 = [-9007199254740991,16,723481485,34814,10,2147483649,-128,65537];
FuzzerInjectionPoint(4);
[26559,128,268435441,2];
FuzzerInjectionPoint(5);
function f4() {
FuzzerInjectionPoint(6);
    const v5 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(7);
    for (let v6 = 0; v6 < 5; v6++) {
FuzzerInjectionPoint(8);
        v6++;
FuzzerInjectionPoint(9);
        const v8 = v5[v6];
FuzzerInjectionPoint(10);
        const v9 = v8 * v8;
FuzzerInjectionPoint(11);
        const v10 = %WasmArray();
FuzzerInjectionPoint(12);
        delete v0[v2];
FuzzerInjectionPoint(13);
        Error = v10;
FuzzerInjectionPoint(14);
        v5[Symbol.asyncIterator];
FuzzerInjectionPoint(15);
        v9 + v9;
FuzzerInjectionPoint(16);
    }
FuzzerInjectionPoint(17);
    return f4;
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
f4();
FuzzerInjectionPoint(20);
f4();
FuzzerInjectionPoint(21);
%OptimizeMaglevOnNextCall(f4);
FuzzerInjectionPoint(22);
f4();
FuzzerInjectionPoint(23);