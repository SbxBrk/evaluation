
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Uint8ClampedArray(1254);
FuzzerInjectionPoint(2);
for (const v3 of v2) {
FuzzerInjectionPoint(3);
    const v5 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(4);
    for (let v6 = 0; v6 < 5; v6++) {
FuzzerInjectionPoint(5);
        const v7 = v5[v6];
FuzzerInjectionPoint(6);
        delete v5[v7];
FuzzerInjectionPoint(7);
        Object.defineProperty(WeakMap, "d", { writable: true, enumerable: true, value: v7 });
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);