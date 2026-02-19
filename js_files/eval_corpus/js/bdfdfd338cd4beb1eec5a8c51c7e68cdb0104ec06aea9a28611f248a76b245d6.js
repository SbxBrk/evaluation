
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = constructor().Intl.Segmenter;
FuzzerInjectionPoint(2);
new v4(v4, v4);
FuzzerInjectionPoint(3);
gc({ execution: "async" });
FuzzerInjectionPoint(4);
const v12 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(5);
for (let v13 = 0; v13 < 5; v13++) {
FuzzerInjectionPoint(6);
    const v14 = v12[v13];
FuzzerInjectionPoint(7);
    const v15 = v14 != v14;
FuzzerInjectionPoint(8);
    v15 || v15;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);