
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new BigUint64Array(1024);
FuzzerInjectionPoint(2);
v2[Symbol.isConcatSpreadable] = BigUint64Array;
FuzzerInjectionPoint(3);
("valueOf").search();
FuzzerInjectionPoint(4);
Uint8Array[1] = Uint8Array;
FuzzerInjectionPoint(5);
([]).concat(v2);
FuzzerInjectionPoint(6);
function f10() {
FuzzerInjectionPoint(7);
    const v11 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(8);
    for (let v12 = 0; v12 < 5; v12++) {
FuzzerInjectionPoint(9);
        v12 & v12;
FuzzerInjectionPoint(10);
        const v14 = v11[v12];
FuzzerInjectionPoint(11);
        const v15 = v14 != v14;
FuzzerInjectionPoint(12);
        v15 || v15;
FuzzerInjectionPoint(13);
    }
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
f10();
FuzzerInjectionPoint(16);
f10();
FuzzerInjectionPoint(17);
%OptimizeMaglevOnNextCall(f10);
FuzzerInjectionPoint(18);
f10();
FuzzerInjectionPoint(19);