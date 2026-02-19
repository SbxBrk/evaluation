
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(2);
for (let v1 = 0; v1 < 5; v1++) {
FuzzerInjectionPoint(3);
    const v3 = ("undefined").fontcolor("undefined");
FuzzerInjectionPoint(4);
    const v4 = v3.fixed(v1);
FuzzerInjectionPoint(5);
    v3.link(v3);
FuzzerInjectionPoint(6);
    Object.defineProperty(v0.__proto__, 0, { enumerable: true, value: v4 });
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);