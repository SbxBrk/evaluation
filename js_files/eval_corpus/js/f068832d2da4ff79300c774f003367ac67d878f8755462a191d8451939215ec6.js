
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
[-2];
FuzzerInjectionPoint(2);
const v4 = [9007199254740990,36726,-612707635,1073741824];
FuzzerInjectionPoint(3);
[-9223372036854775808];
FuzzerInjectionPoint(4);
[-9223372036854775807];
FuzzerInjectionPoint(5);
const v10 = [-9007199254740991,16,723481485,34814,10,2147483649,-128,65537];
FuzzerInjectionPoint(6);
[26559,128,268435441,2];
FuzzerInjectionPoint(7);
function f12() {
FuzzerInjectionPoint(8);
    const v13 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(9);
    for (let v14 = 0; v14 < 5; v14++) {
FuzzerInjectionPoint(10);
        v14--;
FuzzerInjectionPoint(11);
        v14++;
FuzzerInjectionPoint(12);
        const v17 = v13[v14];
FuzzerInjectionPoint(13);
        ~v17;
FuzzerInjectionPoint(14);
        let v19 = v17 * v17;
FuzzerInjectionPoint(15);
        const v20 = v19--;
FuzzerInjectionPoint(16);
        const v21 = %WasmArray();
FuzzerInjectionPoint(17);
        delete v4[v10];
FuzzerInjectionPoint(18);
        NaN = v21;
FuzzerInjectionPoint(19);
        v13[Symbol.asyncIterator];
FuzzerInjectionPoint(20);
        v20 + v20;
FuzzerInjectionPoint(21);
        v17 || v17;
FuzzerInjectionPoint(22);
    }
FuzzerInjectionPoint(23);
    return f12;
FuzzerInjectionPoint(24);
}
FuzzerInjectionPoint(25);
f12();
FuzzerInjectionPoint(26);
f12();
FuzzerInjectionPoint(27);
%OptimizeMaglevOnNextCall(f12);
FuzzerInjectionPoint(28);
f12();
FuzzerInjectionPoint(29);